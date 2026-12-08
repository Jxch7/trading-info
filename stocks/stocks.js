/* Stock Desk — stock-specific rules on top of core.js (window.Desk).
 * Pure functions: no DOM, no network. Browser (window.Stocks) and Node (require).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./core.js'));
  else root.Stocks = factory(root.Desk);
})(typeof self !== 'undefined' ? self : this, function (D) {
  'use strict';
  const { sma, rsi, atr, structure } = D;
  const has = v => v !== null && v !== undefined && v !== '' && !(typeof v === 'number' && !isFinite(v));
  const usd = D.fmt.usd;
  const HORIZON = 5; // one trading week

  /* ---------- dates ---------- */
  const day = s => new Date(String(s).slice(0, 10) + 'T12:00:00'); // date-only strings, read as local noon
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function tradingDaysBetween(from, to) {
    const a = day(from), b = day(to); if (b <= a) return 0;
    let n = 0; const d = new Date(a);
    while (d < b) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (w !== 0 && w !== 6) n++; }
    return n;
  }

  /* ---------- helpers ---------- */
  function retOver(c, n) { return c.length > n ? c[c.length - 1] / c[c.length - 1 - n] - 1 : null; }
  function alignClose(daily, ref) { // ref closes by date, aligned to daily dates (carry forward)
    const m = new Map(ref.map(k => [k.d, k.c])); let last = null;
    return daily.map(k => { if (m.has(k.d)) last = m.get(k.d); return last; });
  }
  function corrBeta(a, b, n = 120) {
    const ra = [], rb = [];
    for (let i = Math.max(1, a.length - n); i < a.length; i++) {
      if (!has(a[i]) || !has(a[i - 1]) || !has(b[i]) || !has(b[i - 1])) continue;
      ra.push(Math.log(a[i] / a[i - 1])); rb.push(Math.log(b[i] / b[i - 1]));
    }
    if (ra.length < 20) return { corr: null, beta: null };
    const m = x => x.reduce((s, v) => s + v, 0) / x.length, ma = m(ra), mb = m(rb);
    let sab = 0, saa = 0, sbb = 0;
    for (let i = 0; i < ra.length; i++) { sab += (ra[i] - ma) * (rb[i] - mb); saa += (ra[i] - ma) ** 2; sbb += (rb[i] - mb) ** 2; }
    return { corr: sab / Math.sqrt(saa * sbb), beta: sab / sbb };
  }

  // Price move on each earnings day. hour 'bmo' (before open): close(d)/close(d-1); otherwise the next session reacts.
  function earningsMoves(daily, reports) {
    const idx = new Map(daily.map((k, i) => [k.d, i]));
    const out = [];
    for (const r of reports) {
      let i = idx.get(r.date);
      if (i === undefined) { // report on a non-trading day: use the next session
        i = daily.findIndex(k => k.d > r.date); if (i < 1) continue;
        out.push({ date: r.date, move: daily[i].c / daily[i - 1].c - 1 }); continue;
      }
      if (r.hour === 'bmo') { if (i >= 1) out.push({ date: r.date, move: daily[i].c / daily[i - 1].c - 1 }); }
      else if (i + 1 < daily.length) out.push({ date: r.date, move: daily[i + 1].c / daily[i].c - 1 });
    }
    return out.sort((x, y) => (x.date < y.date ? 1 : -1));
  }

  /* ---------- full read of one stock (prompt 6, filled from data) ---------- */
  function analyze(daily, spy, opts = {}) {
    const c = daily.map(k => k.c), last = daily[daily.length - 1];
    const price = has(opts.price) ? opts.price : last.c;
    const ma50 = sma(c, 50).pop(), ma200 = sma(c, 200).pop();
    const sc = spy && spy.length ? spy.map(k => k.c) : null;
    const a = atr(daily, 14).pop(), r = rsi(c, 14).pop();
    const yr = daily.slice(-252);
    const hi52 = Math.max(...yr.map(k => k.h)), lo52 = Math.min(...yr.map(k => k.l));
    const st = structure(daily, 3);
    const lv = [...st.highs, ...st.lows].map(s => s.price);
    const support = lv.filter(p => p < price).sort((x, y) => y - x)[0] ?? null;
    const resistance = lv.filter(p => p > price).sort((x, y) => x - y)[0] ?? null;
    const swingLow = [...st.lows].reverse().find(s => s.price < price)?.price ?? null;
    const swingHigh = [...st.highs].reverse().find(s => s.price > price)?.price ?? null;
    const avgVol = daily.slice(-20).reduce((s, k) => s + (k.v || 0), 0) / Math.min(20, daily.length);
    const { corr, beta } = sc ? corrBeta(c, alignClose(daily, spy)) : { corr: null, beta: null };
    const pct = v => (has(v) ? +(v * 100).toFixed(1) : null);
    const moves = opts.reports ? earningsMoves(daily, opts.reports).slice(0, 3) : [];
    const today = opts.today || last.d;
    const earningsDays = opts.nextEarnings ? tradingDaysBetween(today, opts.nextEarnings) : null;
    const inp = {
      ticker: opts.ticker || '', price, ma50, ma200,
      ret1m: pct(retOver(c, 21)), ret3m: pct(retOver(c, 63)),
      spy1m: sc ? pct(retOver(sc, 21)) : null, spy3m: sc ? pct(retOver(sc, 63)) : null,
      earningsDays, holdingDays: opts.holdingDays ?? 15,
      earnMoves: moves.map(m => +(m.move * 100).toFixed(1)), guidance: opts.guidance || '',
      atr: a, maxLossPct: opts.maxLossPct ?? 1,
    };
    const read = D.equity(inp);
    return { read, inp, stats: { price, ma50, ma200, atr: a, atrPct: a / price, rsi: r, hi52, lo52, avgVol, corr, beta, support, resistance, swingLow, swingHigh }, moves, earningsDays };
  }

  /* ---------- predictions: next trading week ----------
   *   long trend  ×2  price vs 200-day average and its 20-day slope
   *   mid trend   ×2  price vs 50-day average and its 5-day slope
   *   relative strength up to ±2  3-month return minus SPY's, ÷ (daily vol × √63)
   *   momentum    up to ±1  20-day return ÷ (daily vol × √20), halved
   *   RSI         ±1  contrarian at 75 / 25
   * Rules kept from the desk: 50-day and 200-day disagreeing → NEUTRAL;
   * lagging SPY with earnings inside the week → NEUTRAL (live only).
   */
  function prep(daily, spy) {
    const c = daily.map(k => k.c), s = spy ? alignClose(daily, spy) : null;
    const lr = c.map((v, i) => (i ? Math.log(v / c[i - 1]) : 0));
    const vol = new Array(c.length).fill(null); let a = 0, b = 0;
    for (let i = 1; i < c.length; i++) {
      a += lr[i]; b += lr[i] ** 2;
      if (i > 30) { a -= lr[i - 30]; b -= lr[i - 30] ** 2; }
      if (i >= 30) vol[i] = Math.sqrt(Math.max(b / 30 - (a / 30) ** 2, 1e-12));
    }
    return { c, s, d: daily.map(k => k.d), m200: sma(c, 200), m50: sma(c, 50), r: rsi(c, 14), vol };
  }
  function scoreAt(P, t, extra = {}) {
    const c = P.c[t], why = [];
    const bias = (ma, back) => {
      if (t < back || !has(ma[t]) || !has(ma[t - back])) return null;
      const sl = (ma[t] - ma[t - back]) / ma[t - back];
      return c > ma[t] && sl > -0.002 ? 1 : c < ma[t] && sl < 0.002 ? -1 : 0;
    };
    const lb = bias(P.m200, 20), mb = bias(P.m50, 5);
    let score = 0, rs = null;
    if (lb !== null) { score += 2 * lb; why.push(lb ? `long-term trend ${lb > 0 ? 'up' : 'down'}` : 'long-term trend flat'); } else why.push('under 200 days of history');
    if (mb !== null) { score += 2 * mb; why.push(mb ? `50-day trend ${mb > 0 ? 'up' : 'down'}` : '50-day trend flat'); }
    if (P.s && t >= 63 && has(P.s[t]) && has(P.s[t - 63]) && has(P.vol[t])) {
      const ex = Math.log(c / P.c[t - 63]) - Math.log(P.s[t] / P.s[t - 63]);
      rs = Math.max(-2, Math.min(2, ex / (P.vol[t] * Math.sqrt(63))));
      score += rs; if (Math.abs(rs) >= 0.5) why.push(rs > 0 ? 'beating the S&P 500' : 'lagging the S&P 500');
    }
    if (t >= 20 && has(P.vol[t])) {
      const m = Math.max(-2, Math.min(2, Math.log(c / P.c[t - 20]) / (P.vol[t] * Math.sqrt(20)))) / 2;
      score += m; if (Math.abs(m) >= 0.5) why.push(m > 0 ? 'strong last month' : 'weak last month');
    }
    const rv = P.r[t];
    if (has(rv) && rv > 75) { score -= 1; why.push(`RSI ${rv.toFixed(0)}: stretched`); }
    if (has(rv) && rv < 25) { score += 1; why.push(`RSI ${rv.toFixed(0)}: washed out`); }
    let signal = score >= 3 ? 'RISE' : score <= -3 ? 'FALL' : 'NEUTRAL';
    if (lb && mb && lb !== mb) { signal = 'NEUTRAL'; why.push('long and short trends disagree, so no call'); }
    const earnings = has(extra.earningsDays) && extra.earningsDays <= HORIZON;
    if (earnings) {
      why.push(`earnings in ${extra.earningsDays} trading day${extra.earningsDays === 1 ? '' : 's'}`);
      if (rs !== null && rs < 0) { signal = 'NEUTRAL'; why.push('lagging the market into earnings, so no call'); }
    }
    const range = has(P.vol[t]) ? Math.exp(P.vol[t] * Math.sqrt(HORIZON)) - 1 : null;
    return { score, signal, why, earnings, range, price: c };
  }
  function backtest(P, from) {
    const n = P.c.length, o = { RISE: [0, 0, 0], FALL: [0, 0, 0] }; let bn = 0, bu = 0;
    for (let t = Math.max(from, 63); t < n - HORIZON; t++) {
      const f = P.c[t + HORIZON] / P.c[t] - 1; bn++; if (f > 0) bu++;
      const sig = scoreAt(P, t).signal; if (sig === 'NEUTRAL') continue;
      const b = o[sig]; b[0]++; b[2] += f; if (sig === 'RISE' ? f > 0 : f < 0) b[1]++;
    }
    const g = b => ({ n: b[0], hitRate: b[0] ? b[1] / b[0] : null, avgRet: b[0] ? b[2] / b[0] : null });
    return { rise: g(o.RISE), fall: g(o.FALL), baseUp: bn ? bu / bn : null, days: bn, horizon: HORIZON };
  }
  function predict(daily, spy, extra = {}) {
    const P = prep(daily, spy);
    return { ...scoreAt(P, P.c.length - 1, extra), bt: backtest(P, Math.max(200, P.c.length - 300)) };
  }

  /* ---------- second opinion (prompt 4 for stocks) ---------- */
  function challenge({ side = 'long', thesis = '', ticker = '', a, earningsDays, holdingDays = 15 }) {
    const long = side === 'long', args = [], add = (w, t) => args.push({ w, t });
    const s = a?.stats || {}, inp = a?.inp || {};
    if (has(s.ma200)) {
      if (long && s.price < s.ma200) add(3, `${ticker} is below its 200-day average (${usd(s.ma200)}). You are buying a long-term downtrend and hoping it turns.`);
      if (!long && s.price > s.ma200) add(3, `${ticker} is above its 200-day average (${usd(s.ma200)}). Shorting a long-term uptrend fights the main current.`);
    }
    if ([inp.ret3m, inp.spy3m].every(has)) {
      if (long && inp.ret3m < inp.spy3m) add(2, `Over 3 months it returned ${inp.ret3m}% against ${inp.spy3m}% for the S&P 500. Why own it instead of the index?`);
      if (!long && inp.ret3m > inp.spy3m) add(2, `It is beating the S&P 500 over 3 months (${inp.ret3m}% vs ${inp.spy3m}%). Strong stocks tend to stay strong.`);
    }
    if (has(earningsDays) && earningsDays <= holdingDays) {
      const mx = (a?.moves || []).map(m => Math.abs(m.move * 100));
      add(2.5, `Earnings land in ${earningsDays} trading days, inside your holding period.` + (mx.length ? ` Recent reports moved it ${mx.map(x => x.toFixed(1) + '%').join(', ')} in a day, and the stock can open far beyond your stop.` : ' A report can gap it straight past your stop.'));
    }
    if (has(s.rsi)) {
      if (long && s.rsi >= 70) add(2, `RSI ${s.rsi.toFixed(0)} says it has run hard. Late buyers often become the sellers' exit.`);
      if (!long && s.rsi <= 30) add(2, `RSI ${s.rsi.toFixed(0)} says it is oversold. Short squeezes start here.`);
    }
    if (long && has(s.hi52) && has(s.atr) && s.hi52 - s.price < s.atr && s.hi52 > s.price) add(1.5, `The 52-week high (${usd(s.hi52)}) is less than a day's normal move away. That is where earlier buyers sell to break even.`);
    if (long && has(s.resistance) && has(s.atr) && s.resistance - s.price < s.atr) add(1.5, `Resistance at ${usd(s.resistance)} is under one day's normal move away. The upside is capped before the idea has room.`);
    if (has(s.beta) && s.beta > 1.4) add(1, `Its beta is ${s.beta.toFixed(2)}: when the market drops 1%, it tends to drop ${s.beta.toFixed(1)}%. Your thesis says nothing about the market.`);
    if (thesis && thesis.split(/\s+/).length < 8) add(1, 'The reason is one short line. If you cannot explain why the market is wrong, it is an opinion, not an edge.');
    if (/moon|sure|guarant|can't lose|cant lose|easy|always/i.test(thesis)) add(1.5, 'The reason uses certainty words. Certainty is a feeling, not a signal.');
    add(0.5, 'Stocks cannot be sold while the market is closed. Bad news overnight opens the stock wherever it opens, not at your stop.');
    add(0.4, 'A Fed decision or inflation report moves the whole market at once and can override any single-stock story.');
    args.sort((x, y) => y.w - x.w);
    const score = args.reduce((t, x) => t + (x.w >= 1 ? x.w : 0), 0);
    const conviction = Math.max(1, Math.min(10, Math.round(8 - score)));
    return {
      top3: args.slice(0, 3).map(x => x.t), conviction,
      verdict: conviction >= 7 ? 'The idea holds up. The case against it is mostly general risk.' : conviction >= 4 ? 'The idea is weaker than it looked. Go smaller, or wait for a better entry.' : 'The idea did not survive. Leave it alone for now.',
      likelyLoss: long ? `It drifts up toward ${has(s.resistance) ? usd(s.resistance) : 'recent highs'}, stalls, then a weak market day or an earnings miss gaps it below your stop.` : 'Good news or a market rally gaps it up overnight, past your stop.',
      ignoring: long ? 'How far it has already moved, whether it is beating the index, and what the next earnings report could do.' : 'That uptrends persist, and that one strong report can squeeze every short at once.',
      other: long ? `A seller sees ${has(s.hi52) ? 'supply near the 52-week high of ' + usd(s.hi52) + ', ' : ''}a stretched chart and better value elsewhere.` : `A buyer sees ${has(s.support) ? 'support at ' + usd(s.support) + ', ' : ''}a business still growing, and shorts who must eventually buy back.`,
    };
  }

  /* ---------- portfolio review (prompt 5 for stocks) ---------- */
  function portfolio(holdings, cashPct, info = {}) {
    const ps = holdings.filter(h => h.ticker && h.value > 0);
    if (!ps.length) return null;
    const total = ps.reduce((s, h) => s + h.value, 0) / (1 - (has(cashPct) ? cashPct / 100 : 0));
    ps.forEach(h => { h.w = h.value / total * 100; });
    const steps = [];
    const atRisk = ps.reduce((s, h) => s + (has(h.stop) && h.price ? h.w * Math.max(0, (h.price - h.stop) / h.price) : 0), 0);
    const noStop = ps.filter(h => !has(h.stop));
    const pnl = ps.reduce((s, h) => s + (h.cost ? (h.price - h.cost) * h.shares : 0), 0);
    steps.push({ title: 'How much is at risk', text: `You hold ${ps.length} stock${ps.length === 1 ? '' : 's'} worth ${usd(ps.reduce((s, h) => s + h.value, 0))}, with ${has(cashPct) ? cashPct + '%' : 'no'} cash. Unrealised gain/loss: ${usd(pnl)}. ` + (noStop.length ? `${noStop.map(h => h.ticker).join(', ')} ${noStop.length === 1 ? 'has' : 'have'} no stop, so that whole ${noStop.reduce((s, h) => s + h.w, 0).toFixed(0)}% of your account is exposed.` : `If every stop is hit, you lose about ${atRisk.toFixed(1)}% of your account.`) });
    const sectors = {};
    ps.forEach(h => { const k = info[h.ticker]?.sector || 'Unknown sector'; sectors[k] = (sectors[k] || 0) + h.w; });
    const topSec = Object.entries(sectors).sort((a, b) => b[1] - a[1])[0];
    const market = ps.filter(h => (info[h.ticker]?.corr ?? 0) >= 0.6);
    const mw = market.reduce((s, h) => s + h.w, 0);
    steps.push({ title: 'Hidden concentration', text: (topSec && topSec[1] > 40 && topSec[0] !== 'Unknown sector' ? `${topSec[1].toFixed(0)}% of your account is in ${topSec[0]}. A bad week for that one industry hits most of your money at once. ` : 'No single industry dominates. ') + (market.length >= 2 ? `${market.map(h => h.ticker).join(', ')} all move closely with the S&P 500, so ${mw.toFixed(0)}% of your account is really one bet on the market.` : '') });
    const big = ps.slice().sort((a, b) => b.w * (info[b.ticker]?.atrPct || 0.02) * (has(b.stop) ? 1 : 1.5) - a.w * (info[a.ticker]?.atrPct || 0.02) * (has(a.stop) ? 1 : 1.5))[0];
    const bv = info[big.ticker]?.atrPct;
    steps.push({ title: 'Biggest single risk', text: `${big.ticker}, at ${big.w.toFixed(0)}% of your account${bv ? `, moving about ${(bv * 100).toFixed(1)}% on a normal day` : ''}${has(big.stop) ? '' : ', with no stop'}. A bad week of two normal moves against it costs about ${(big.w * 2 * (bv || 0.02)).toFixed(1)}% of your account.` });
    const small = ps.filter(h => h.w < 2);
    const over = ps.length > 10 || small.length >= 3;
    steps.push({ title: 'Too many positions?', text: over ? `${ps.length} positions${small.length ? `, ${small.length} under 2% each` : ''}. Positions that small barely move your account but still take attention.` : `${ps.length} position${ps.length === 1 ? '' : 's'} is easy to manage.` });
    let change;
    if (noStop.length) change = `Decide on a stop for ${noStop.map(h => h.ticker).join(', ')}, a price where you admit you were wrong.`;
    else if (big.w > 25) change = `Trim ${big.ticker} toward 25% of your account. No single stock should be able to sink your year.`;
    else if (topSec && topSec[1] > 40 && topSec[0] !== 'Unknown sector') change = `Trim ${topSec[0]} below 40% of your account by cutting its weakest holding.`;
    else if (over) change = `Close the ${small.length} smallest positions and focus on your best ideas.`;
    else change = 'Leave it alone. Your risk looks reasonable.';
    steps.push({ title: 'One change that helps most', text: change });
    return { steps, change, total, sectors };
  }

  /* ---------- sample data (clearly labelled in the UI) ---------- */

  /* ---------- self-teaching forecast ----------
   * Predicts each stock's return over the next HORIZON trading days.
   * It replays history one day at a time: on each day it predicts using only what was known then,
   * and HORIZON days later it sees the actual result, measures the miss and corrects its weights
   * (online regression with AdaGrad steps). The same loop continues daily on live prices and news.
   * Inputs include company-news and market-news mood, scored from headlines with a finance word list.
   */
  const POS = 'beat beats beating surge surges soar soars soaring jump jumps rally rallies record upgrade upgraded upgrades outperform raises raised raise boost boosts boosted strong stronger growth grows grew profit profitable gain gains gained bullish buy expands expansion approval approved wins win won breakthrough exceeds exceeded tops topped rebound rebounds recover recovery partnership launch launches dividend buyback optimistic upbeat higher climbs climb climbed best positive accelerate accelerates momentum innovative'.split(' ');
  const NEG = 'miss misses missed plunge plunges plunged sink sinks sank tumble tumbles tumbled fall falls fell drop drops dropped slump slumps downgrade downgraded downgrades underperform cut cuts cutting weak weaker loss losses lose losing bearish sell lawsuit sued probe investigation recall fraud layoffs layoff fine fined warning warns warned decline declines declined lower lowers worst negative risk risks concern concerns fears fear slowdown slows delay delays delayed halt halted bankruptcy default crash crashes tariff tariffs antitrust scandal resigns plummets plummet'.split(' ');
  const NEGATORS = new Set(['not', 'no', "didn't", "doesn't", "isn't", "won't", 'without', 'fails', 'failed']);
  const POSSET = new Set(POS), NEGSET = new Set(NEG);
  function sentiment(text) {
    const w = String(text || '').toLowerCase().replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean);
    let p = 0, n = 0;
    w.forEach((t, i) => { const flip = NEGATORS.has(w[i - 1]) || NEGATORS.has(w[i - 2]); if (POSSET.has(t)) flip ? n++ : p++; else if (NEGSET.has(t)) flip ? p++ : n++; });
    return { score: p + n ? (p - n) / (p + n) : 0, hits: p + n };
  }
  // news items (Finnhub shape: datetime in unix seconds) -> { 'YYYY-MM-DD': { s: summed score, n: items } }
  function newsByDay(items, into = {}) {
    const seen = new Set();
    for (const x of items || []) {
      if (!x || !x.datetime || seen.has(x.headline)) continue; seen.add(x.headline);
      const k = iso(new Date(x.datetime * 1000)), sc = sentiment((x.headline || '') + '. ' + (x.summary || ''));
      const e = into[k] || (into[k] = { s: 0, n: 0, ids: [] });
      if (e.ids && e.ids.includes(x.id || x.headline)) continue;
      e.s += sc.score; e.n++; if (e.ids) { e.ids.push(x.id || x.headline); if (e.ids.length > 60) e.ids.shift(); }
    }
    return into;
  }

  const FEATS = [
    ['trend200', 'Price vs 200-day average'], ['trend50', 'Price vs 50-day average'], ['rs', 'Beating the S&P 500 (1 month)'],
    ['mom5', 'Last week’s move'], ['mom21', 'Last month’s move'], ['rsi', 'RSI (stretched up or down)'], ['jumpy', 'How jumpy it is'],
    ['volume', 'Trading volume vs normal'], ['market', 'S&P 500 trend'], ['news', 'Company news mood'], ['newsN', 'Amount of company news'], ['mood', 'Market news mood'],
  ];
  function lprep(daily, spy) {
    const P = prep(daily, spy);
    P.v = daily.map(k => k.v || 0); P.vma = sma(P.v, 20);
    P.sm200 = P.s ? sma(P.s.map(v => v ?? 0), 200) : null;
    return P;
  }
  function moodAt(map, d, t) { // weighted mood over the last 3 trading days, and item count
    if (!map) return [0, 0];
    let s = 0, n = 0;
    for (let k = Math.max(0, t - 2); k <= t; k++) { const e = map[d[k]]; if (e) { s += e.s; n += e.n; } }
    // weekend news belongs to Monday
    if (t > 0) { const a = day(d[t - 1]), b = day(d[t]); for (const x = new Date(a); (x.setDate(x.getDate() + 1), x < b);) { const e = map[iso(x)]; if (e) { s += e.s; n += e.n; } } }
    return [n ? s / n : 0, n];
  }
  function featuresAt(P, t, sent, mkt) {
    const c = P.c, v = P.vol[t] || 0.02, r = (n) => (t >= n ? Math.log(c[t] / c[t - n]) : 0);
    const sr = P.s && P.s[t] && P.s[t - 21] ? Math.log(P.s[t] / P.s[t - 21]) : 0;
    const [nm, nn] = moodAt(sent, P.d, t), [mm] = moodAt(mkt, P.d, t);
    return [
      P.m200[t] ? Math.log(c[t] / P.m200[t]) / v / 10 : 0,
      P.m50[t] ? Math.log(c[t] / P.m50[t]) / v / 5 : 0,
      (r(21) - sr) / (v * Math.sqrt(21)),
      r(5) / (v * Math.sqrt(5)),
      r(21) / (v * Math.sqrt(21)),
      P.r[t] != null ? (P.r[t] - 50) / 25 : 0,
      Math.log(v / 0.02),
      P.vma[t] ? Math.log((P.v[t] + 1) / (P.vma[t] + 1)) : 0,
      P.sm200 && P.sm200[t] && P.s[t] ? Math.log(P.s[t] / P.sm200[t]) * 10 : 0,
      nm * Math.min(1, nn / 3),
      Math.log1p(nn),
      mm,
    ];
  }
  function newModel(nf = FEATS.length) { return { w: new Array(nf + 1).fill(0), G: new Array(nf + 1).fill(1e-6), mu: new Array(nf).fill(0), m2: new Array(nf).fill(0), n: 0, seen: 0 }; }
  function zs(m, x) { return x.map((v, i) => (m.n > 1 ? (v - m.mu[i]) / Math.sqrt(m.m2[i] / (m.n - 1) + 1e-9) : 0)); }
  function observe(m, x) { m.n++; x.forEach((v, i) => { const d = v - m.mu[i]; m.mu[i] += d / m.n; m.m2[i] += d * (v - m.mu[i]); }); }
  function guess(m, z) { let y = m.w[0]; z.forEach((v, i) => { y += m.w[i + 1] * Math.max(-4, Math.min(4, v)); }); return y; }
  function correct(m, z, y, eta = 0.03, l2 = 0.002) {
    const err = Math.max(-2.5, Math.min(2.5, guess(m, z) - y)); // Huber: one wild week can't wreck it
    const g = [err].concat(z.map((v, i) => err * Math.max(-4, Math.min(4, v)) + l2 * m.w[i + 1]));
    g.forEach((gi, i) => { m.G[i] += gi * gi; m.w[i] -= eta * gi / Math.sqrt(m.G[i]); });
    m.seen++;
  }
  /* series: [{ sym, daily, sent }]; spy daily; mkt: market-news map. Returns everything the page needs. */
  function teach(series, spy, mkt = null, opt = {}) {
    const H = opt.horizon || HORIZON, start = opt.start || 210;
    const m = newModel(), byDate = new Map(), due = new Map(), out = {};
    for (const S_ of series) {
      const P = lprep(S_.daily, S_.bench || spy); if (P.c.length < start + H + 2) continue;
      out[S_.sym] = { P, preds: new Array(P.c.length).fill(null), sent: S_.sent };
      for (let t = start; t < P.c.length; t++) { const k = P.d[t]; if (!byDate.has(k)) byDate.set(k, []); byDate.get(k).push([S_.sym, t]); }
    }
    const dates = [...byDate.keys()].sort();
    const log = []; let ySum = 0, yN = 0;
    for (const D of dates) {
      // 1) results that came due today: grade, then learn
      for (const s of due.get(D) || []) {
        const o = out[s.sym], P = o.P, y = Math.log(P.c[s.t + H] / P.c[s.t]) / (P.vol[s.t] * Math.sqrt(H));
        const scale = P.vol[s.t] * Math.sqrt(H);
        log.push({ d: P.d[s.t], due: D, sym: s.sym, pred: Math.expm1(s.yhat * scale), act: Math.expm1(y * scale), base: Math.expm1((yN ? ySum / yN : 0) * scale) });
        correct(m, s.z, y); ySum += y; yN++;
      }
      due.delete(D);
      // 2) today's forecasts, made before knowing the outcome
      for (const [sym, t] of byDate.get(D)) {
        const o = out[sym], P = o.P, x = featuresAt(P, t, o.sent, mkt);
        observe(m, x); const z = zs(m, x), yhat = guess(m, z);
        o.preds[t] = Math.expm1(yhat * P.vol[t] * Math.sqrt(H));
        if (t + H < P.c.length) { const k = P.d[t + H]; if (!due.has(k)) due.set(k, []); due.get(k).push({ sym, t, z, yhat }); }
      }
    }
    // score: recent part (after warm-up), and a learning curve over everything
    const recent = log.filter(x => x.due >= (dates[Math.max(0, dates.length - 1 - (opt.recentDays || 250))] || ''));
    const stats = a => {
      if (!a.length) return null;
      const mae = a.reduce((t, x) => t + Math.abs(x.pred - x.act), 0) / a.length, maeBase = a.reduce((t, x) => t + Math.abs(x.base - x.act), 0) / a.length;
      const dir = a.filter(x => Math.abs(x.pred) > 1e-9), hit = dir.filter(x => (x.pred > 0) === (x.act > 0)).length / (dir.length || 1);
      const upRate = a.filter(x => x.act > 0).length / a.length;
      const rmseZ = Math.sqrt(a.reduce((t, x) => t + (x.pred - x.act) ** 2, 0) / a.length);
      return { n: a.length, mae, maeBase, skill: maeBase ? 1 - mae / maeBase : 0, hit, upRate, rmse: rmseZ };
    };
    const curve = []; const W = Math.max(60, Math.round(log.length / 25));
    for (let i = W; i <= log.length; i += Math.max(1, Math.round(W / 3))) { const s = stats(log.slice(i - W, i)); curve.push({ d: log[i - 1].due, mae: s.mae, maeBase: s.maeBase, hit: s.hit }); }
    // what it learned: weight on each (standardised) input
    const learned = FEATS.map((f, i) => ({ key: f[0], label: f[1], w: m.w[i + 1] })).sort((a, b) => Math.abs(b.w) - Math.abs(a.w));
    // band: typical miss in units of each stock's own weekly volatility
    const zRes = recent.length ? Math.sqrt(recent.reduce((t, x) => { const o = out[x.sym], tt = o.P.d.indexOf(x.d), sc = o.P.vol[tt] * Math.sqrt(H); return t + ((Math.log1p(x.pred) - Math.log1p(x.act)) / sc) ** 2; }, 0) / recent.length) : 1;
    const forecasts = {};
    for (const [sym, o] of Object.entries(out)) {
      const P = o.P, t = P.c.length - 1, sc = P.vol[t] * Math.sqrt(H), p = o.preds[t];
      const mine = recent.filter(x => x.sym === sym);
      const [nm, nn] = moodAt(o.sent, P.d, t);
      forecasts[sym] = { pred: p, lo: Math.expm1(Math.log1p(p) - 1.28 * zRes * sc), hi: Math.expm1(Math.log1p(p) + 1.28 * zRes * sc), price: P.c[t], target: P.c[t] * (1 + p), conf: Math.min(1, Math.abs(Math.log1p(p)) / (zRes * sc) * 2), stats: stats(mine), news: nm, newsN: nn };
    }
    return { forecasts, out, log, stats: stats(recent), all: stats(log), curve, learned, model: m, horizon: H, zRes };
  }

  function seeded(str) { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
  function sampleDaily(ticker, n = 520, today = new Date()) {
    const rnd = seeded(ticker), drift = (rnd() - 0.4) * 0.002, vol = 0.008 + rnd() * 0.02;
    let p = 20 + rnd() * 400; const out = []; const d = new Date(today); const dates = [];
    while (dates.length < n) { const w = d.getDay(); if (w !== 0 && w !== 6) dates.unshift(iso(d)); d.setDate(d.getDate() - 1); }
    for (const ds of dates) {
      const o = p; p = p * Math.exp(drift + vol * (rnd() + rnd() + rnd() - 1.5) * 1.6);
      const h = Math.max(o, p) * (1 + rnd() * vol), l = Math.min(o, p) * (1 - rnd() * vol);
      out.push({ d: ds, o, h, l, c: p, v: Math.round(1e6 + rnd() * 3e7) });
    }
    return out;
  }

  return { HORIZON, tradingDaysBetween, iso, day, earningsMoves, analyze, prep, scoreAt, backtest, predict, challenge, portfolio, corrBeta, alignClose, sampleDaily, sentiment, newsByDay, FEATS, featuresAt, lprep, teach };
});
