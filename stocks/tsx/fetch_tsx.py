#!/usr/bin/env python3
"""Fetch TSX / TSX Venture data for the Stock Desk.

Runs in a GitHub Action (no browser CORS limits there) and writes one JSON file per symbol:
    OUT/tsx/RY.TO.json  - daily history (2 years), today's 5-minute prices, company profile,
                          key figures, analyst ratings, earnings, and recent news
    OUT/tsx/index.json  - every tracked symbol with its latest price
The site reads these files from the repo's `data` branch.

Usage: python3 fetch_tsx.py SYMBOLS_FILE OUT_DIR
Standard library only. Data comes from Yahoo Finance's public endpoints, which are unofficial
and can change; a symbol that fails keeps its previous file and gets an `error` note.
"""
import http.cookiejar
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone

UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
jar = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
INFO_EVERY = 12 * 3600      # company profile / figures: twice a day is plenty
NEWS_KEEP_DAYS = 60
crumb = None


def get(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'application/json,text/plain,*/*'})
            with opener.open(req, timeout=20) as r:
                return r.read().decode('utf-8')
        except urllib.error.HTTPError as e:
            if e.code in (401, 403, 404):
                raise
            time.sleep(2 * (i + 1))
        except Exception:
            time.sleep(2 * (i + 1))
    raise RuntimeError('failed: ' + url)


def get_json(url):
    return json.loads(get(url))


def get_crumb():
    """Yahoo's detailed company data needs a cookie + crumb pair."""
    global crumb
    if crumb is not None:
        return crumb
    crumb = ''
    try:
        try:
            get('https://fc.yahoo.com', tries=1)
        except Exception:
            pass  # returns 404 but sets the cookie
        c = get('https://query1.finance.yahoo.com/v1/test/getcrumb').strip()
        if c and '<' not in c and len(c) < 40:
            crumb = c
    except Exception:
        pass
    return crumb


def raw(v):
    if isinstance(v, dict):
        return v.get('raw')
    return v


def norm(sym):
    """'rci.b' -> 'RCI-B.TO', 'shop' -> 'SHOP.TO', 'abc.v' stays on the Venture exchange."""
    s = sym.strip().upper()
    if not s or s.startswith('#'):
        return None
    suf = '.TO'
    for x in ('.TO', '.V', '.NE', '.CN'):
        if s.endswith(x):
            s, suf = s[: -len(x)], x
            break
    return s.replace('.', '-') + suf


def day_of(ts, off):
    return datetime.fromtimestamp(ts + off, tz=timezone.utc).strftime('%Y-%m-%d')


def chart(sym, rng, interval):
    q = urllib.parse.urlencode({'range': rng, 'interval': interval, 'includePrePost': 'false', 'events': 'div,split'})
    j = get_json(f'https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(sym)}?{q}')
    res = (j.get('chart') or {}).get('result') or []
    if not res:
        err = ((j.get('chart') or {}).get('error') or {}).get('description') or 'no data'
        raise LookupError(err)
    return res[0]


def parse_daily(r):
    meta, ts = r.get('meta', {}), r.get('timestamp') or []
    q = ((r.get('indicators') or {}).get('quote') or [{}])[0]
    off = meta.get('gmtoffset') or 0
    rows, seen = [], set()
    for i, t in enumerate(ts):
        c = (q.get('close') or [None])[i] if i < len(q.get('close') or []) else None
        if c is None:
            continue
        d = day_of(t, off)
        if d in seen:  # Yahoo sometimes repeats today's bar
            rows = [x for x in rows if x['d'] != d]
        seen.add(d)
        g = lambda k: (q.get(k) or [None] * len(ts))[i]
        o, h, l, v = g('open'), g('high'), g('low'), g('volume')
        rows.append({'d': d, 'o': round(o if o is not None else c, 4), 'h': round(h if h is not None else c, 4),
                     'l': round(l if l is not None else c, 4), 'c': round(c, 4), 'v': int(v or 0)})
    return meta, rows


def parse_intraday(r):
    ts = r.get('timestamp') or []
    cl = (((r.get('indicators') or {}).get('quote') or [{}])[0].get('close')) or []
    pts = [{'t': t * 1000, 'c': round(c, 4)} for t, c in zip(ts, cl) if c is not None]
    if not pts:
        return []
    off = (r.get('meta') or {}).get('gmtoffset') or 0
    last = day_of(pts[-1]['t'] // 1000, off)
    return [p for p in pts if day_of(p['t'] // 1000, off) == last]


def search(sym):
    q = urllib.parse.urlencode({'q': sym, 'quotesCount': 3, 'newsCount': 12, 'enableFuzzyQuery': 'false'})
    return get_json('https://query1.finance.yahoo.com/v1/finance/search?' + q)


def parse_news(j):
    out = []
    for n in j.get('news') or []:
        img = ''
        for res in ((n.get('thumbnail') or {}).get('resolutions') or []):
            if str(res.get('url', '')).startswith('https://') and (not img or 100 <= (res.get('width') or 0) <= 400):
                img = res['url']
        link = n.get('link') or ''
        if not link.startswith('https://') or not n.get('title'):
            continue
        out.append({'id': n.get('uuid') or link, 'headline': n['title'], 'source': n.get('publisher') or '',
                    'datetime': int(n.get('providerPublishTime') or 0), 'url': link, 'image': img, 'summary': ''})
    return out


def summary(sym):
    c = get_crumb()
    mods = 'assetProfile,summaryDetail,defaultKeyStatistics,financialData,recommendationTrend,calendarEvents,earningsHistory,earningsTrend,price'
    q = {'modules': mods}
    if c:
        q['crumb'] = c
    j = get_json(f'https://query2.finance.yahoo.com/v10/finance/quoteSummary/{urllib.parse.quote(sym)}?' + urllib.parse.urlencode(q))
    res = ((j.get('quoteSummary') or {}).get('result') or [None])[0]
    if not res:
        raise LookupError('no summary')
    return res


def parse_summary(res):
    ap, sd, ks, fd, pr = (res.get(k) or {} for k in ('assetProfile', 'summaryDetail', 'defaultKeyStatistics', 'financialData', 'price'))
    pct = lambda v: None if raw(v) is None else round(raw(v) * 100, 2)
    info = {
        'name': pr.get('longName') or pr.get('shortName'), 'sector': ap.get('sector'), 'industry': ap.get('industry'),
        'summary': ap.get('longBusinessSummary'), 'website': ap.get('website'), 'employees': ap.get('fullTimeEmployees'),
        'city': ap.get('city'), 'country': ap.get('country'), 'currency': pr.get('currency'),
        'exchange': pr.get('exchangeName'),
    }
    figures = {
        'pe': raw(sd.get('trailingPE')), 'forwardPe': raw(sd.get('forwardPE')), 'eps': raw(ks.get('trailingEps')),
        'divYield': pct(sd.get('dividendYield')), 'margin': pct(fd.get('profitMargins')), 'revGrowth': pct(fd.get('revenueGrowth')),
        'roe': pct(fd.get('returnOnEquity')), 'debtEq': None if raw(fd.get('debtToEquity')) is None else round(raw(fd.get('debtToEquity')) / 100, 2),
        'beta': raw(sd.get('beta')) or raw(ks.get('beta')), 'cap': raw(pr.get('marketCap')) or raw(sd.get('marketCap')),
        'shares': raw(ks.get('sharesOutstanding')), 'ret1y': pct(ks.get('52WeekChange')),
        'target': raw(fd.get('targetMeanPrice')), 'analysts': raw(fd.get('numberOfAnalystOpinions')), 'recKey': fd.get('recommendationKey'),
    }
    rec = []
    for t in ((res.get('recommendationTrend') or {}).get('trend') or []):
        rec.append({'period': t.get('period'), 'strongBuy': t.get('strongBuy', 0), 'buy': t.get('buy', 0), 'hold': t.get('hold', 0),
                    'sell': t.get('sell', 0), 'strongSell': t.get('strongSell', 0)})
    quarters = []
    for h in ((res.get('earningsHistory') or {}).get('history') or []):
        a, e = raw(h.get('epsActual')), raw(h.get('epsEstimate'))
        sp = raw(h.get('surprisePercent'))
        q = raw(h.get('quarter'))
        quarters.append({'period': datetime.fromtimestamp(q, tz=timezone.utc).strftime('%Y-%m-%d') if q else None,
                         'actual': a, 'estimate': e, 'surprisePercent': None if sp is None else round(sp * 100, 2)})
    ce = ((res.get('calendarEvents') or {}).get('earnings') or {})
    dates = [raw(x) for x in (ce.get('earningsDate') or []) if raw(x)]
    nxt = datetime.fromtimestamp(min(dates), tz=timezone.utc).strftime('%Y-%m-%d') if dates else None
    earnings = {'next': nxt, 'nextEps': raw(ce.get('earningsAverage')), 'nextRev': raw(ce.get('revenueAverage')), 'quarters': quarters[-4:]}
    return info, figures, rec, earnings


def merge_news(old, new):
    cut = time.time() - NEWS_KEEP_DAYS * 86400
    by = {n['id']: n for n in (old or []) if n.get('datetime', 0) > cut}
    for n in new:
        by[n['id']] = n
    return sorted(by.values(), key=lambda n: -n['datetime'])[:80]


def fetch(sym, prev):
    now = time.time()
    out = dict(prev or {})
    out.pop('error', None)
    out['sym'] = sym
    meta, daily = parse_daily(chart(sym, '2y', '1d'))
    if not daily:
        raise LookupError('no price history')
    out['daily'] = daily
    out['name'] = out.get('name') or meta.get('longName') or meta.get('shortName') or sym
    out['exchange'] = meta.get('fullExchangeName') or meta.get('exchangeName') or out.get('exchange')
    out['currency'] = meta.get('currency') or 'CAD'
    out['price'] = meta.get('regularMarketPrice') or daily[-1]['c']
    out['prev'] = daily[-2]['c'] if len(daily) > 1 else meta.get('chartPreviousClose')
    out['marketTime'] = (meta.get('regularMarketTime') or 0) * 1000
    out['hi52'], out['lo52'] = meta.get('fiftyTwoWeekHigh'), meta.get('fiftyTwoWeekLow')
    time.sleep(0.4)
    try:
        out['intraday'] = parse_intraday(chart(sym, '1d', '5m'))
    except Exception:
        out['intraday'] = out.get('intraday') or []
    time.sleep(0.4)
    try:
        sj = search(sym)
        out['news'] = merge_news(out.get('news'), parse_news(sj))
        for q in sj.get('quotes') or []:
            if q.get('symbol') == sym:
                out['sector'] = out.get('sector') or q.get('sectorDisp') or q.get('sector')
                out['industry'] = out.get('industry') or q.get('industryDisp') or q.get('industry')
                out['name'] = q.get('longname') or out['name']
    except Exception:
        pass
    if now - (out.get('infoAt') or 0) > INFO_EVERY:
        time.sleep(0.4)
        try:
            info, figures, rec, earnings = parse_summary(summary(sym))
            out.update({k: v for k, v in info.items() if v})
            out['figures'], out['rec'], out['earnings'] = figures, rec, earnings
            out['infoAt'] = now
        except Exception as e:
            out['infoNote'] = 'company details unavailable: ' + str(e)[:80]
    out['updated'] = int(now * 1000)
    return out


def main(symfile, outdir):
    syms = []
    for line in open(symfile):
        s = norm(line.split('#')[0])
        if s and s not in syms:
            syms.append(s)
    d = os.path.join(outdir, 'tsx')
    os.makedirs(d, exist_ok=True)
    index = []
    for sym in syms:
        path = os.path.join(d, sym + '.json')
        prev = None
        if os.path.exists(path):
            try:
                with open(path) as fh:
                    prev = json.load(fh)
            except Exception:
                prev = None
        try:
            data = fetch(sym, prev)
            print('ok ', sym, len(data['daily']), 'days', len(data.get('news') or []), 'news')
        except Exception as e:
            data = dict(prev or {'sym': sym})
            data['error'] = str(e)[:120] or 'failed'
            data['errorAt'] = int(time.time() * 1000)
            print('ERR', sym, data['error'])
        with open(path, 'w') as f:
            json.dump(data, f, separators=(',', ':'))
        index.append({'sym': sym, 'name': data.get('name') or sym, 'sector': data.get('sector'), 'price': data.get('price'), 'prev': data.get('prev'),
                      'updated': data.get('updated'), 'error': data.get('error')})
        time.sleep(0.6)
    with open(os.path.join(d, 'index.json'), 'w') as f:
        json.dump({'updated': int(time.time() * 1000), 'symbols': index}, f, separators=(',', ':'))


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
