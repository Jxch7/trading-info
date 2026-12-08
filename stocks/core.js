/* Trading Desk core — the rules engine behind the six desk workflows.
 * Pure functions, no DOM, no network. Works in the browser (window.Desk) and Node (require).
 * Every function returns { steps: [...], ...result } so the reasoning is always shown.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Desk = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const NS = 'not supplied';
  const has = v => v !== null && v !== undefined && v !== '' && !(typeof v === 'number' && !isFinite(v));
  const r2 = (v, d = 2) => (has(v) ? Number(v.toFixed(d)) : v);
  const usd = v => (has(v) ? '$' + Number(v).toLocaleString('en-US', { maximumFractionDigits: v < 1 ? 6 : 2 }) : NS);
  const pct = (v, d = 2) => (has(v) ? (v * 100).toFixed(d) + '%' : NS);

  /* ---------- indicators ---------- */
  function sma(values, n) {
    const out = new Array(values.length).fill(null);
    let sum = 0;
    for (let i = 0; i < values.length; i++) {
      sum += values[i];
      if (i >= n) sum -= values[i - n];
      if (i >= n - 1) out[i] = sum / n;
    }
    return out;
  }

  // Wilder RSI
  function rsi(closes, n = 14) {
    const out = new Array(closes.length).fill(null);
    if (closes.length <= n) return out;
    let gain = 0, loss = 0;
    for (let i = 1; i <= n; i++) {
      const d = closes[i] - closes[i - 1];
      if (d >= 0) gain += d; else loss -= d;
    }
    gain /= n; loss /= n;
    out[n] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
    for (let i = n + 1; i < closes.length; i++) {
      const d = closes[i] - closes[i - 1];
      gain = (gain * (n - 1) + Math.max(d, 0)) / n;
      loss = (loss * (n - 1) + Math.max(-d, 0)) / n;
      out[i] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
    }
    return out;
  }

  // Wilder ATR over candles {h,l,c}
  function atr(candles, n = 14) {
    const out = new Array(candles.length).fill(null);
    if (candles.length <= n) return out;
    const tr = candles.map((k, i) => i === 0 ? k.h - k.l :
      Math.max(k.h - k.l, Math.abs(k.h - candles[i - 1].c), Math.abs(k.l - candles[i - 1].c)));
    let a = 0;
    for (let i = 1; i <= n; i++) a += tr[i];
    a /= n; out[n] = a;
    for (let i = n + 1; i < candles.length; i++) { a = (a * (n - 1) + tr[i]) / n; out[i] = a; }
    return out;
  }

  // Fractal swing points: a high/low that is the extreme of `k` bars on each side.
  function swings(candles, k = 2) {
    const highs = [], lows = [];
    for (let i = k; i < candles.length - k; i++) {
      let isH = true, isL = true;
      for (let j = i - k; j <= i + k; j++) {
        if (j === i) continue;
        // ties: the earlier bar of an equal pair counts as the swing
        if (j < i ? candles[j].h >= candles[i].h : candles[j].h > candles[i].h) isH = false;
        if (j < i ? candles[j].l <= candles[i].l : candles[j].l < candles[i].l) isL = false;
      }
      if (isH) highs.push({ i, price: candles[i].h, t: candles[i].t });
      if (isL) lows.push({ i, price: candles[i].l, t: candles[i].t });
    }
    return { highs, lows };
  }

  // Market structure from the last two swing highs and lows.
  function structure(candles, k = 2) {
    const { highs, lows } = swings(candles, k);
    if (highs.length < 2 || lows.length < 2) return { label: 'insufficient swings', bias: 0, highs, lows };
    const [h1, h2] = highs.slice(-2).map(s => s.price);
    const [l1, l2] = lows.slice(-2).map(s => s.price);
    const hh = h2 > h1, hl = l2 > l1;
    let label, bias;
    if (hh && hl) { label = 'higher highs and higher lows (uptrend)'; bias = 1; }
    else if (!hh && !hl) { label = 'lower highs and lower lows (downtrend)'; bias = -1; }
    else if (hh && !hl) { label = 'higher high but lower low (expanding / messy)'; bias = 0; }
    else { label = 'lower high but higher low (contracting / coiling)'; bias = 0; }
    return { label, bias, highs, lows, lastHigh: h2, lastLow: l2 };
  }

  // Group consecutive candles n at a time (daily->weekly with n=7, 1h->4h with n=4).
  function resample(candles, n) {
    const out = [];
    const start = candles.length % n; // keep the newest group complete
    for (let i = start; i + n <= candles.length; i += n) {
      const g = candles.slice(i, i + n);
      out.push({ t: g[0].t, o: g[0].o, h: Math.max(...g.map(k => k.h)), l: Math.min(...g.map(k => k.l)), c: g[n - 1].c, v: g.reduce((a, k) => a + (k.v || 0), 0) });
    }
    return out;
  }

  const slopeOf = (series, back) => {
    const i = series.length - 1;
    if (!has(series[i]) || !has(series[i - back])) return null;
    return (series[i] - series[i - back]) / series[i - back];
  };
  const dirWord = s => (!has(s) ? 'unknown' : s > 0.002 ? 'rising' : s < -0.002 ? 'falling' : 'flat');

  /* Derive the cascade inputs from raw candles: weekly, daily, 4h arrays of {t,o,h,l,c,v}. */
  function deriveInputs({ weekly = [], daily = [], h4 = [] }, price) {
    const wc = weekly.map(k => k.c), dc = daily.map(k => k.c);
    price = has(price) ? price : (dc.length ? dc[dc.length - 1] : null);
    const w200 = sma(wc, 200), d50 = sma(dc, 50), d200 = sma(dc, 200);
    const wMA = w200[w200.length - 1], dMA = d50[d50.length - 1];
    const wSlope = slopeOf(w200, 4), dSlope = slopeOf(d50, 5);
    const dAtr = atr(daily, 14), dRsi = rsi(dc, 14);
    const dStruct = structure(daily, 3), h4Struct = structure(h4, 2);
    const all = [...dStruct.highs, ...dStruct.lows].map(s => s.price);
    const above = all.filter(p => p > price).sort((a, b) => a - b);
    const below = all.filter(p => p < price).sort((a, b) => b - a);
    return {
      price,
      weekly: { ma: wMA, maLen: wc.length >= 200 ? 200 : null, bars: wc.length, slope: wSlope,
        position: has(wMA) ? (price > wMA ? 'above' : 'below') : null, direction: dirWord(wSlope) },
      daily: { ma: dMA, ma200: d200[d200.length - 1], slope: dSlope,
        position: has(dMA) ? (price > dMA ? 'above' : 'below') : null, direction: dirWord(dSlope) },
      h4: { label: h4Struct.label, bias: h4Struct.bias, lastHigh: h4Struct.lastHigh, lastLow: h4Struct.lastLow },
      rsi: dRsi[dRsi.length - 1],
      atr: dAtr[dAtr.length - 1],
      // most recent swing on the 4h (falling back to the daily) that sits on the right side of price — for stops
      stopLow: ([...h4Struct.lows].reverse().find(x => x.price < price) || [...dStruct.lows].reverse().find(x => x.price < price) || {}).price ?? null,
      stopHigh: ([...h4Struct.highs].reverse().find(x => x.price > price) || [...dStruct.highs].reverse().find(x => x.price > price) || {}).price ?? null,
      support: below[0] ?? null,
      resistance: above[0] ?? null,
      swingLow: dStruct.lastLow ?? null,
      swingHigh: dStruct.lastHigh ?? null,
    };
  }

  /* ---------- 1. Cascading-timeframe analysis ---------- */
  function cascade(inp) {
    const s = [];
    const p = inp.price;
    // Step 1: weekly (boss)
    let wBias = 0;
    const w = inp.weekly || {};
    if (!has(w.position)) s.push({ title: 'Weekly trend (boss timeframe)', text: `Weekly data ${NS}. Without the boss timeframe there is no trade.` });
    else {
      if (w.position === 'above' && w.direction !== 'falling') wBias = 1;
      else if (w.position === 'below' && w.direction !== 'rising') wBias = -1;
      const read = wBias === 1 ? 'bullish' : wBias === -1 ? 'bearish' : 'neutral (price and the average\'s slope disagree)';
      s.push({ title: 'Weekly trend (boss timeframe)', text: `Price ${usd(p)} is ${w.position} the ${w.maLen ? '200-week' : 'long-term weekly'} average${has(w.ma) ? ' (' + usd(w.ma) + ')' : ''}, which is ${w.direction}. Weekly read: ${read}.` +
        (w.bars && w.bars < 200 ? ` Only ${w.bars} weekly bars available, so the 200-week average is ${NS}.` : '') });
    }
    // Step 2: daily
    let dBias = 0, relation = 'neutral';
    const d = inp.daily || {};
    if (!has(d.position)) s.push({ title: 'Daily vs weekly', text: `Daily data ${NS}.` });
    else {
      if (d.position === 'above' && d.direction !== 'falling') dBias = 1;
      else if (d.position === 'below' && d.direction !== 'rising') dBias = -1;
      relation = dBias === 0 || wBias === 0 ? 'neutral' : dBias === wBias ? 'agrees' : 'disagrees';
      s.push({ title: 'Daily vs weekly', text: `Price is ${d.position} the 50-day average${has(d.ma) ? ' (' + usd(d.ma) + ')' : ''}, which is ${d.direction}. The daily ${relation === 'agrees' ? 'AGREES with' : relation === 'disagrees' ? 'DISAGREES with' : 'is NEUTRAL relative to'} the weekly.` });
    }
    // Step 3: 4h timing
    const h = inp.h4 || {};
    const h4Bias = has(h.bias) ? h.bias : 0;
    let timing = `4-hour structure ${NS}.`;
    if (h.label) {
      const aligned = wBias !== 0 && h4Bias === wBias;
      timing = `4-hour shows ${h.label}. ` + (wBias === 0 ? 'Timing is moot without a weekly direction.' :
        aligned ? 'It is aligned with the higher timeframes — timing is acceptable now.' :
        h4Bias === 0 ? 'It is undecided — wait for the 4-hour to print structure in the trend direction.' :
        'It is moving against the higher timeframes — this is a pullback; wait for it to turn before entering.');
    }
    s.push({ title: '4-hour (timing only)', text: timing });
    // RSI context
    let rsiNote = '';
    if (has(inp.rsi)) {
      rsiNote = inp.rsi >= 70 ? `Daily RSI ${r2(inp.rsi, 1)} is overbought: chasing longs here is poor value.` :
        inp.rsi <= 30 ? `Daily RSI ${r2(inp.rsi, 1)} is oversold: pressing shorts here is poor value.` :
        `Daily RSI ${r2(inp.rsi, 1)} is mid-range: no momentum extreme.`;
    }
    // Step 4: levels
    s.push({ title: 'Nearest support and resistance', text: `Support: ${usd(inp.support)}${has(inp.support) && has(p) ? ' (' + pct((p - inp.support) / p) + ' below)' : ''}. Resistance: ${usd(inp.resistance)}${has(inp.resistance) && has(p) ? ' (' + pct((inp.resistance - p) / p) + ' above)' : ''}.` + (rsiNote ? ' ' + rsiNote : '') + (inp.notes ? ` Other context: ${inp.notes}` : '') });
    // Step 5: decision
    let direction = 'NO-TRADE', why;
    if (wBias === 0) why = 'The weekly has no clear direction, so the boss timeframe gives no permission.';
    else if (relation === 'disagrees') why = 'Weekly and daily disagree — the rule defaults to no-trade.';
    else if (relation === 'neutral') why = 'The daily has not confirmed the weekly yet — no confirmation, no trade.';
    else {
      direction = wBias === 1 ? 'LONG' : 'SHORT';
      why = `Weekly and daily are both ${wBias === 1 ? 'bullish' : 'bearish'}.`;
      if ((wBias === 1 && inp.rsi >= 70) || (wBias === -1 && inp.rsi <= 30)) why += ' Momentum is stretched: wait for a pullback rather than enter at market.';
      if (h4Bias !== wBias) why += ' Wait for the 4-hour to turn in the trend direction before entering.';
    }
    s.push({ title: 'Decision', text: `${direction}. ${why}` });

    const thesis = direction === 'LONG' ? `Weekly and daily uptrends are aligned; buy pullbacks while price holds above ${usd(inp.support ?? d.ma)}.` :
      direction === 'SHORT' ? `Weekly and daily downtrends are aligned; sell rallies while price stays below ${usd(inp.resistance ?? d.ma)}.` :
      'Timeframes are not aligned; standing aside is the position.';
    const wrong = direction === 'LONG' ? `A daily close below ${usd(Math.min(...[inp.support, d.ma].filter(has)))} (support / 50-day average) proves this wrong.` :
      direction === 'SHORT' ? `A daily close above ${usd(Math.max(...[inp.resistance, d.ma].filter(has)))} (resistance / 50-day average) proves this wrong.` :
      `The no-trade is wrong if the daily ${wBias === 1 ? 'reclaims and holds above' : wBias === -1 ? 'loses and holds below' : 'and weekly align on one side of'} the 50-day average${has(d.ma) ? ' (' + usd(d.ma) + ')' : ''}.`;
    return { steps: s, direction, thesis, wrong, bias: { weekly: wBias, daily: dBias, h4: h4Bias, relation } };
  }

  /* ---------- 2. Position sizing ---------- */
  function positionSize({ account, riskPct, entry, stop, asset = '', maxNotionalPct = 25 }) {
    const s = [], flags = [];
    if (![account, riskPct, entry, stop].every(has)) return { steps: [{ title: 'Inputs', text: `Account, risk %, entry and stop are all required. Missing values: ${NS}.` }], verdict: 'INCOMPLETE', flags };
    if (riskPct > 2) flags.push(`Risk of ${riskPct}% exceeds the 1–2% rule. Capped at 2%.`);
    const rp = Math.min(riskPct, 2);
    const dollarRisk = account * rp / 100;
    s.push({ title: 'Dollar risk allowed', text: `${usd(account)} × ${rp}% = ${usd(dollarRisk)}` });
    const perUnit = Math.abs(entry - stop);
    if (perUnit === 0) return { steps: s.concat({ title: 'Risk per unit', text: 'Entry equals stop — undefined risk. Trade rejected.' }), verdict: 'REJECT', flags };
    s.push({ title: 'Risk per unit', text: `|${usd(entry)} − ${usd(stop)}| = ${usd(perUnit)} (${pct(perUnit / entry)} of entry)` });
    let units = dollarRisk / perUnit;
    s.push({ title: 'Position size in units', text: `${usd(dollarRisk)} ÷ ${usd(perUnit)} = ${r2(units, 6)} ${asset}` });
    let notional = units * entry;
    s.push({ title: 'Position size in dollars', text: `${r2(units, 6)} × ${usd(entry)} = ${usd(notional)}` });
    let notionalPct = notional / account * 100;
    s.push({ title: 'Notional as % of account', text: `${usd(notional)} ÷ ${usd(account)} = ${r2(notionalPct)}%` });
    let verdict = 'OK', actualRisk = dollarRisk;
    if (notionalPct > maxNotionalPct) {
      const capUnits = account * maxNotionalPct / 100 / entry;
      actualRisk = capUnits * perUnit;
      flags.push(`Notional ${r2(notionalPct)}% is over the ${maxNotionalPct}% cap: the stop is tight relative to the size. Reduced to ${r2(capUnits, 6)} units (${usd(capUnits * entry)}), which risks ${usd(actualRisk)} (${r2(actualRisk / account * 100)}%). Do not move the stop to get size back.`);
      units = capUnits; notional = capUnits * entry; notionalPct = maxNotionalPct; verdict = 'REDUCED';
    }
    s.push({ title: 'Sanity check', text: verdict === 'OK' ? `Notional is within the ${maxNotionalPct}% cap. Stop stays where the trade idea breaks — never moved closer to allow more size.` : flags[flags.length - 1] });
    return { steps: s, verdict, flags, dollarRisk, perUnit, units, notional, notionalPct, actualRisk };
  }

  /* ---------- 3. Exit plan ---------- */
  function exitPlan({ side, entry, swing, atr: a, resistance, support, bufferAtr = 0.5, tpClosePct = 50 }) {
    const s = [], flags = [];
    const long = String(side).toLowerCase() === 'long';
    if (![entry, swing, a].every(has)) return { steps: [{ title: 'Inputs', text: `Entry, swing level and ATR are required (${NS}).` }], flags, verdict: 'INCOMPLETE' };
    if (long ? swing >= entry : swing <= entry) {
      return { steps: [{ title: 'Structure', text: `For a ${long ? 'long' : 'short'} the swing ${long ? 'low' : 'high'} (${usd(swing)}) must be ${long ? 'below' : 'above'} entry (${usd(entry)}). The thesis has no structural level to lean on — no trade.` }], flags, verdict: 'REJECT' };
    }
    const stop = long ? swing - bufferAtr * a : swing + bufferAtr * a;
    const risk = Math.abs(entry - stop);
    s.push({ title: 'Initial stop-loss', text: `${usd(stop)} — ${bufferAtr} × ATR (${usd(bufferAtr * a)}) ${long ? 'below the swing low' : 'above the swing high'} at ${usd(swing)}. If price trades there, the structure that justified the ${long ? 'long' : 'short'} has broken; the ATR buffer keeps normal noise from tagging it. Risk = ${usd(risk)} per unit (${pct(risk / entry)}).` });
    if (risk / a > 3) flags.push(`Stop is ${r2(risk / a, 1)} ATR away — wide. Size down rather than tighten it.`);
    if (risk / a < 0.75) flags.push(`Stop is only ${r2(risk / a, 1)} ATR away — inside normal daily noise.`);
    const target = long ? resistance : support;
    let tp1, rr;
    if (has(target) && (long ? target > entry : target < entry)) {
      tp1 = long ? target - 0.1 * a : target + 0.1 * a; // front-run the level slightly
      rr = Math.abs(tp1 - entry) / risk;
    } else {
      tp1 = long ? entry + 2 * risk : entry - 2 * risk; rr = 2;
      flags.push(`No ${long ? 'resistance above' : 'support below'} supplied — first target set at 2R.`);
    }
    s.push({ title: 'First take-profit', text: `${usd(tp1)} — just ${long ? 'under resistance' : 'above support'}${has(target) ? ' at ' + usd(target) : ''}, which is ${rr.toFixed(2)}R. Close ${tpClosePct}% of the position there and move the stop on the rest to break-even (${usd(entry)}).` });
    if (rr < 1.5) flags.push(`Reward to the first target is only ${rr.toFixed(2)}R. Below 1.5R the trade is not worth taking from here — wait for a better entry.`);
    const trail = long ? `below each new higher swing low on the 4-hour chart minus ${bufferAtr} ATR (${usd(bufferAtr * a)}), or 2 × ATR (${usd(2 * a)}) under the highest close since entry — whichever is higher` :
      `above each new lower swing high on the 4-hour chart plus ${bufferAtr} ATR (${usd(bufferAtr * a)}), or 2 × ATR (${usd(2 * a)}) over the lowest close since entry — whichever is lower`;
    s.push({ title: 'Plan for the remainder', text: `Trail the stop ${trail}. Only ever move it in the trade's favour.` });
    s.push({ title: 'Invalidation', text: `A daily close ${long ? 'below' : 'above'} ${usd(swing)} (the swing ${long ? 'low' : 'high'}) means the thesis is dead — close everything at once, even if the stop has not been hit.` });
    return { steps: s, flags, verdict: rr < 1.5 ? 'POOR R:R' : 'OK', stop, tp1, rr, risk };
  }

  /* ---------- 4. Devil's advocate ---------- */
  function challenge({ side, entry, thesis = '', cascadeResult, rsi: rv, funding, fearGreed, resistance, support, atr: a, weeklyBias, dailyBias, btcCorr, asset = '' }) {
    const long = String(side).toLowerCase() === 'long';
    const args = [];
    const add = (w, text) => args.push({ w, text });
    const wb = has(weeklyBias) ? weeklyBias : cascadeResult?.bias?.weekly;
    const db = has(dailyBias) ? dailyBias : cascadeResult?.bias?.daily;
    if (has(wb) && wb !== 0 && wb !== (long ? 1 : -1)) add(3, `You are trading against the weekly trend. The boss timeframe is ${wb === 1 ? 'up' : 'down'}; counter-trend trades need perfect timing and still lose most of the time.`);
    if (has(wb) && wb === 0) add(1.5, 'The weekly trend is undecided. Without a higher-timeframe tailwind, the move you expect has no engine behind it.');
    if (has(db) && db !== 0 && db !== (long ? 1 : -1)) add(2, `The daily trend is ${db === 1 ? 'up' : 'down'} — against you. You are betting on a reversal that has not happened.`);
    if (has(rv)) {
      if (long && rv >= 70) add(2, `Daily RSI ${r2(rv, 1)} is overbought — you are buying after the move, where late longs become exit liquidity.`);
      if (!long && rv <= 30) add(2, `Daily RSI ${r2(rv, 1)} is oversold — you are shorting into exhaustion where squeezes start.`);
    }
    if (has(funding)) {
      const f8 = funding * 100;
      if (long && funding > 0.0003) add(2, `Funding is ${f8.toFixed(4)}% per 8h — longs are crowded and paying to hold. Crowded longs get flushed.`);
      if (!long && funding < -0.0001) add(2, `Funding is ${f8.toFixed(4)}% per 8h — shorts are crowded and paying. That is squeeze fuel.`);
    }
    if (has(fearGreed)) {
      if (long && fearGreed >= 75) add(1.5, `Fear & Greed is ${fearGreed} (extreme greed). Sentiment is already all-in on your side.`);
      if (!long && fearGreed <= 25) add(1.5, `Fear & Greed is ${fearGreed} (extreme fear). Everyone who wanted to sell may already have sold.`);
    }
    const lvl = long ? resistance : support;
    if (has(lvl) && has(a) && has(entry) && Math.abs(lvl - entry) < a) add(2, `${long ? 'Resistance' : 'Support'} at ${usd(lvl)} is less than one daily ATR away. Your upside is capped before the trade has room to work.`);
    if (has(btcCorr) && btcCorr > 0.7 && !/btc|bitcoin/i.test(asset)) add(1, `${asset || 'This coin'} has a ${r2(btcCorr, 2)} correlation with BTC — this is a leveraged BTC bet in disguise, and your thesis says nothing about BTC.`);
    if (thesis && thesis.split(/\s+/).length < 8) add(1, 'The thesis is one short line. If you cannot explain why the market is wrong, you have an opinion, not an edge.');
    if (/moon|pump|sure|guarant|can't lose|cant lose|easy/i.test(thesis)) add(1.5, 'The thesis uses certainty language. Certainty is a feeling, not a signal.');
    // generic but always true
    add(0.5, 'Weekend and overnight liquidity in crypto is thin; a single liquidation cascade can gap through your stop.');
    add(0.4, 'A macro surprise (CPI, rates, an ETF-flow reversal) moves every coin together and overrides any single-asset thesis.');
    args.sort((x, y) => y.w - x.w);
    const top3 = args.slice(0, 3).map(x => x.text);
    const score = args.reduce((acc, x) => acc + (x.w >= 1 ? x.w : 0), 0);
    const conviction = Math.max(1, Math.min(10, Math.round(8 - score)));
    const likelyLoss = long ? `Price pokes ${has(lvl) ? 'into ' + usd(lvl) : 'higher'}, stalls, then a funding-driven flush or a BTC drop takes it back through your entry and the stop within days.` :
      `A short squeeze: price grinds ${has(lvl) ? 'toward ' + usd(lvl) : 'lower'}, then crowded shorts are forced out on a weekend spike through your stop.`;
    const ignoring = long ? 'How far price has already moved, who is left to buy above here, and what BTC does next.' : 'That trends persist, how many shorts are already in, and that one green day squeezes them all.';
    const other = long ? `A seller sees ${has(resistance) ? 'supply at ' + usd(resistance) + ', ' : ''}stretched momentum or crowded positioning, and a better risk-reward fading the move than chasing it.` :
      `A buyer sees ${has(support) ? 'demand at ' + usd(support) + ', ' : ''}washed-out sentiment and shorts that must eventually cover.`;
    const verdict = conviction >= 7 ? 'The thesis survives — the case against it is mostly generic risk.' : conviction >= 4 ? 'The thesis is weaker than you thought. Trade it smaller or wait for a better entry.' : 'The thesis did not survive. Stand aside.';
    return { top3, all: args.map(x => x.text), likelyLoss, ignoring, other, conviction, verdict };
  }

  /* ---------- 5. Portfolio review ---------- */
  const STABLES = /^(USDT|USDC|DAI|FDUSD|TUSD|USDE|PYUSD|BUSD)$/i;
  function portfolio(positions, cashPct, corr = {}) {
    const s = [];
    const ps = positions.filter(p => p.asset);
    if (!ps.length) return { steps: [{ title: 'Book', text: 'No positions entered.' }] };
    const gross = ps.reduce((a, p) => a + Math.abs(p.sizePct), 0);
    const net = ps.reduce((a, p) => a + (p.side === 'short' ? -1 : 1) * p.sizePct, 0);
    const withStop = ps.filter(p => has(p.stop) && has(p.current));
    const atRisk = withStop.reduce((a, p) => a + p.sizePct * Math.max(0, (p.side === 'short' ? p.stop - p.current : p.current - p.stop) / p.current), 0);
    const pnl = ps.reduce((a, p) => a + (has(p.entry) && has(p.current) ? p.sizePct * (p.side === 'short' ? p.entry - p.current : p.current - p.entry) / p.entry : 0), 0);
    s.push({ title: 'Total exposure', text: `Gross ${r2(gross, 1)}% of account, net ${net >= 0 ? 'long' : 'short'} ${r2(Math.abs(net), 1)}%. Cash ${has(cashPct) ? cashPct + '%' : NS}. Unrealized P&L ≈ ${r2(pnl, 2)}% of account. ` +
      (withStop.length === ps.length ? `If every stop is hit you lose ≈ ${r2(atRisk, 2)}% of the account.` :
        `${ps.length - withStop.length} of ${ps.length} positions have no stop — for those, the full ${r2(ps.filter(p => !has(p.stop)).reduce((a, p) => a + p.sizePct, 0), 1)}% notional is at risk.`) + (gross > 100 ? ' Gross over 100% means you are using leverage.' : '') });
    // concentration: crypto non-stables are BTC beta unless measured correlation says otherwise
    const beta = ps.filter(p => !STABLES.test(p.asset) && p.kind !== 'equity' && (corr[p.asset] === undefined || corr[p.asset] >= 0.6 || /BTC/i.test(p.asset)));
    const betaNet = beta.reduce((a, p) => a + (p.side === 'short' ? -1 : 1) * p.sizePct, 0);
    s.push({ title: 'Hidden concentration', text: beta.length >= 2 ? `${beta.map(p => p.asset + (corr[p.asset] !== undefined ? ` (ρ ${r2(corr[p.asset], 2)})` : '')).join(', ')} all move with BTC. Together that is one ${betaNet >= 0 ? 'long' : 'short'} BTC bet of ${r2(Math.abs(betaNet), 1)}% of the account, not ${beta.length} separate ideas.` : 'No obvious single-factor cluster.' });
    // biggest risk: size × volatility (ATR %), or just size if no ATR
    const scored = ps.map(p => ({ p, score: p.sizePct * (has(p.atrPct) ? p.atrPct : 1) * (has(p.stop) ? 1 : 1.5) }));
    scored.sort((a, b) => b.score - a.score);
    const big = scored[0].p;
    s.push({ title: 'Biggest single risk', text: `${big.asset} ${big.side} at ${big.sizePct}% of the account${has(big.atrPct) ? `, moving ${r2(big.atrPct, 1)}% on an average day` : ''}${has(big.stop) ? '' : ', with no stop'}. A 2-ATR move against it costs ≈ ${r2(big.sizePct * 2 * (has(big.atrPct) ? big.atrPct : 5) / 100, 2)}% of the account.` });
    const small = ps.filter(p => p.sizePct < 2);
    const over = ps.length > 6 || small.length >= 3;
    s.push({ title: 'Over-trading?', text: over ? `${ps.length} positions${small.length ? `, ${small.length} under 2% each` : ''}. Positions that small cannot move the account but still take attention. Yes — too many.` : `${ps.length} positions is manageable.` });
    let change;
    if (ps.some(p => !has(p.stop))) change = `Put a stop on ${ps.filter(p => !has(p.stop)).map(p => p.asset).join(', ')} today — an unstopped position is unlimited risk.`;
    else if (beta.length >= 2 && Math.abs(betaNet) > 50) change = `Trim the BTC-beta cluster from ${r2(Math.abs(betaNet), 1)}% to under 50% by cutting the weakest names (${beta.slice().sort((a, b) => ((a.current - a.entry) / a.entry) - ((b.current - b.entry) / b.entry))[0].asset} first).`;
    else if (gross > 100) change = `Cut gross exposure below 100% — leverage is the risk, not any single coin.`;
    else if (over) change = `Close the ${small.length} smallest positions and concentrate attention on your best two or three ideas.`;
    else change = `Leave the book alone; the risk profile is reasonable. Trim ${big.asset} if it grows past 25%.`;
    s.push({ title: 'One concrete change', text: change });
    return { steps: s, gross, net, atRisk, pnl, cluster: betaNet, change };
  }

  /* ---------- 6. Equity analysis ---------- */
  function equity(inp) {
    const s = [];
    const { ticker = '', price, ma50, ma200, ret1m, spy1m, ret3m, spy3m, earningsDays, holdingDays, earnMoves = [], guidance, atr: a, maxLossPct } = inp;
    // 1. Trend
    let trend = 0;
    if (has(price) && has(ma50) && has(ma200)) {
      const a50 = price > ma50, a200 = price > ma200;
      trend = a50 && a200 ? 1 : !a50 && !a200 ? -1 : 0;
      s.push({ title: 'Trend', text: `Price ${usd(price)} is ${a50 ? 'above' : 'below'} the 50-day (${usd(ma50)}) and ${a200 ? 'above' : 'below'} the 200-day (${usd(ma200)}). ${trend ? 'They agree: ' + (trend > 0 ? 'uptrend.' : 'downtrend.') : 'They disagree: no clean trend.'}${ma50 > ma200 ? ' The 50-day is above the 200-day.' : ' The 50-day is below the 200-day.'}` });
    } else s.push({ title: 'Trend', text: `Price or moving averages ${NS}.` });
    // 2. RS
    let lags = null;
    if ([ret1m, spy1m, ret3m, spy3m].every(has)) {
      const b1 = ret1m > spy1m, b3 = ret3m > spy3m;
      lags = !b1 && !b3;
      s.push({ title: 'Relative strength vs SPY', text: `1 month: ${ret1m}% vs ${spy1m}% (${b1 ? 'beating' : 'lagging'}). 3 months: ${ret3m}% vs ${spy3m}% (${b3 ? 'beating' : 'lagging'}). ${lags ? 'It lags on both — there is no reason to own it instead of the index.' : b1 && b3 ? 'It leads on both.' : 'Mixed leadership.'}` });
    } else s.push({ title: 'Relative strength vs SPY', text: `Return figures ${NS}.` });
    // 3. Earnings
    const moves = earnMoves.filter(has).map(Math.abs);
    const maxMove = moves.length ? Math.max(...moves) : null;
    let inside = null;
    if (has(earningsDays) && has(holdingDays)) inside = earningsDays <= holdingDays;
    s.push({ title: 'Earnings', text: `Last report and guidance: ${guidance || NS}. ` +
      (inside === null ? `Earnings timing ${NS}.` : inside ? `The next report is ${earningsDays} trading days away — INSIDE your ${holdingDays}-day holding period. Past earnings-day moves: ${moves.length ? moves.map(m => m + '%').join(', ') : NS}.` : `The next report is ${earningsDays} trading days away — outside your holding period.`) });
    // 4. Gap-aware invalidation & size
    let stop = null, posPct = null;
    if (has(price) && has(a) && has(maxLossPct)) {
      const structural = has(ma50) && trend >= 0 && ma50 < price ? Math.min(ma50, price - 1.5 * a) : price - 1.5 * a;
      stop = structural;
      const stopPct = (price - stop) / price * 100;
      const gapPct = inside && has(maxMove) ? maxMove : (a / price * 100);
      const worst = Math.max(stopPct, gapPct) + (inside && has(maxMove) ? 0 : gapPct * 0.5);
      posPct = maxLossPct / worst * 100;
      s.push({ title: 'Gap-aware invalidation', text: `Invalidation at ${usd(stop)} (${r2(stopPct)}% below), ${has(ma50) && stop === ma50 ? 'the 50-day average' : '1.5 × ATR below price'}. The stock can gap through it while the market is closed: assume a worst-case loss of ${r2(worst)}% per share (${inside && has(maxMove) ? 'the largest recent earnings move' : 'stop distance plus half a day\'s range of slippage'}). To keep that inside your ${maxLossPct}% max loss, the position must be no more than ${r2(posPct, 1)}% of the account.` +
        (inside && has(maxMove) && maxMove > stopPct ? ` A repeat of the ${maxMove}% earnings move would blow straight through the stop — wait until after the report.` : '') });
    } else s.push({ title: 'Gap-aware invalidation', text: `Price, ATR or max loss ${NS}.` });
    // 5. Decision
    let direction = 'NO-TRADE', why;
    if (lags && inside) why = 'It lags SPY and earnings fall inside the holding period — default no-trade.';
    else if (trend === 1 && lags !== true) { direction = 'LONG'; why = 'Trend is up on both averages and relative strength is not lagging.'; }
    else if (trend === -1 && lags === true) { direction = 'SHORT'; why = 'Downtrend on both averages and it lags the index.'; }
    else why = 'Trend and relative strength do not line up.';
    if (direction !== 'NO-TRADE' && inside && has(maxMove) && has(stop) && maxMove > (price - stop) / price * 100) why += ' Enter only after the earnings report.';
    s.push({ title: 'Decision', text: `${direction}. ${why}` });
    const thesis = direction === 'LONG' ? `${ticker} is in an uptrend and outperforming SPY; hold while above ${usd(stop)}.` : direction === 'SHORT' ? `${ticker} is trending down and lagging SPY.` : `${ticker} offers no edge over simply owning SPY right now.`;
    const fact = lags !== null ? `1- and 3-month returns vs SPY (${ret1m}% / ${ret3m}% vs ${spy1m}% / ${spy3m}%)` : has(ma50) ? `Price vs the 50-day average (${usd(ma50)})` : NS;
    return { steps: s, direction, thesis, invalidation: stop, positionPct: posPct, fact };
  }

  /* ---------- 7. Predictions: score every coin with the desk's own rules ----------
   * One scoring function, used both live and in the backtest, so the hit rates shown
   * describe exactly the model that makes today's call. Daily candles only, plus
   * optional live extras (4h structure, funding) that the backtest cannot see.
   *   weekly bias  ×3  price vs 1400-day average (= 200-week average) and its 28-day slope
   *   daily bias   ×2  price vs 50-day average and its 5-day slope
   *   4h structure ×1  live only
   *   momentum     ×1  20-day return ÷ (daily volatility × √20), clipped to ±2
   *   RSI          ±1  mean reversion at extremes (>75 → −1, <25 → +1)
   *   funding      ±0.5 contrarian: crowded longs → −0.5, crowded shorts → +0.5 (live only)
   * Desk rule kept: weekly and daily disagreeing → NEUTRAL whatever the score.
   */
  const HORIZON = 7;
  function prepSeries(daily) {
    const c = daily.map(k => k.c);
    const lr = c.map((v, i) => (i ? Math.log(v / c[i - 1]) : 0));
    const vol = new Array(c.length).fill(null);
    let s = 0, s2 = 0;
    for (let i = 1; i < c.length; i++) {
      s += lr[i]; s2 += lr[i] ** 2;
      if (i > 30) { s -= lr[i - 30]; s2 -= lr[i - 30] ** 2; }
      if (i >= 30) vol[i] = Math.sqrt(Math.max(s2 / 30 - (s / 30) ** 2, 1e-12));
    }
    return { c, w: sma(c, 1400), d: sma(c, 50), r: rsi(c, 14), a: atr(daily, 14), vol };
  }
  function scoreAt(P, t, extra = {}) {
    const c = P.c[t], why = [];
    const bias = (ma, back) => {
      if (!has(ma[t]) || !has(ma[t - back])) return null;
      const sl = (ma[t] - ma[t - back]) / ma[t - back];
      if (c > ma[t] && sl > -0.002) return 1;
      if (c < ma[t] && sl < 0.002) return -1;
      return 0;
    };
    const wb = bias(P.w, 28), db = bias(P.d, 5);
    let score = 0;
    if (wb !== null) { score += 3 * wb; why.push(wb ? `weekly trend ${wb > 0 ? 'up' : 'down'}` : 'weekly trend flat'); } else why.push('under 200 weeks of history');
    if (db !== null) { score += 2 * db; why.push(db ? `daily trend ${db > 0 ? 'up' : 'down'}` : 'daily trend flat'); }
    if (has(extra.h4) && extra.h4) { score += extra.h4; why.push(`4h ${extra.h4 > 0 ? 'higher highs' : 'lower lows'}`); }
    let mom = null;
    if (t >= 20 && has(P.vol[t])) {
      mom = Math.max(-2, Math.min(2, Math.log(c / P.c[t - 20]) / (P.vol[t] * Math.sqrt(20))));
      score += mom; if (Math.abs(mom) >= 0.75) why.push(`${mom > 0 ? 'strong' : 'weak'} 20-day momentum`);
    }
    const rv = P.r[t];
    if (has(rv) && rv > 75) { score -= 1; why.push(`RSI ${rv.toFixed(0)} overbought`); }
    if (has(rv) && rv < 25) { score += 1; why.push(`RSI ${rv.toFixed(0)} oversold`); }
    if (has(extra.funding)) {
      if (extra.funding > 0.0005) { score -= 0.5; why.push('crowded longs (funding)'); }
      if (extra.funding < -0.0002) { score += 0.5; why.push('crowded shorts (funding)'); }
    }
    const conflict = wb && db && wb !== db;
    const signal = conflict ? 'NEUTRAL' : score >= 3 ? 'RISE' : score <= -3 ? 'FALL' : 'NEUTRAL';
    if (conflict) why.push('weekly and daily disagree → no call');
    const atrPct = has(P.a[t]) ? P.a[t] / c : null;
    const range = has(P.vol[t]) ? (Math.exp(P.vol[t] * Math.sqrt(HORIZON)) - 1) : null; // 1-sigma 7-day move
    return { score, signal, why, wb, db, mom, rsi: rv, atrPct, range, price: c };
  }
  // Walk forward through history: at each day, score with data up to that day only, compare with the next 7 days.
  function backtest(P, from = 1450) {
    const n = P.c.length, out = { RISE: { n: 0, hit: 0, ret: 0 }, FALL: { n: 0, hit: 0, ret: 0 }, base: { n: 0, up: 0 }, start: null };
    for (let t = Math.max(from, 60); t < n - HORIZON; t++) {
      const fwd = P.c[t + HORIZON] / P.c[t] - 1;
      out.base.n++; if (fwd > 0) out.base.up++;
      const s = scoreAt(P, t);
      if (s.signal === 'NEUTRAL') continue;
      if (out.start === null) out.start = t;
      const b = out[s.signal]; b.n++; b.ret += fwd;
      if ((s.signal === 'RISE' && fwd > 0) || (s.signal === 'FALL' && fwd < 0)) b.hit++;
    }
    const f = b => ({ n: b.n, hitRate: b.n ? b.hit / b.n : null, avgRet: b.n ? b.ret / b.n : null });
    return { rise: f(out.RISE), fall: f(out.FALL), baseUp: out.base.n ? out.base.up / out.base.n : null, days: out.base.n, horizon: HORIZON };
  }
  function predict(daily, extra = {}) {
    const P = prepSeries(daily);
    return { ...scoreAt(P, P.c.length - 1, extra), bt: backtest(P, Math.min(1450, Math.max(60, P.c.length - 365))) };
  }

  /* ---------- prompt builders (paste into Claude) ---------- */
  const prompts = {
    cascade: (a, i) => `You are a disciplined technical analyst. Analyze ${a} using a top-down cascading-timeframe method. Do NOT give a recommendation until you have worked through every step.\n\nHere is the data I have:\n- Weekly trend: ${i.weekly?.position ?? NS} its 200-week average (${usd(i.weekly?.ma)}), ${i.weekly?.direction ?? NS}\n- Daily trend: ${i.daily?.position ?? NS} 50-day average (${usd(i.daily?.ma)}), ${i.daily?.direction ?? NS}\n- 4-hour: ${i.h4?.label ?? NS}\n- Current price: ${usd(i.price)}\n- RSI (daily): ${has(i.rsi) ? r2(i.rsi, 1) : NS}\n- Anything else I know: ${i.notes || NS}\n\nWork through this in order:\n1. What is the WEEKLY trend telling me? (this is the boss timeframe)\n2. Does the DAILY agree with the weekly, disagree, or is it neutral?\n3. What does the 4-hour add for timing only?\n4. Where is the nearest support and resistance?\n5. Given steps 1-4, is this a long setup, a short setup, or a no-trade? If the weekly and daily disagree, default to no-trade.\n\nEnd with: direction, one-line thesis, and the single condition that would prove you wrong.`,
  };

  return { version: 3, sma, rsi, atr, swings, resample, structure, deriveInputs, cascade, positionSize, exitPlan, challenge, portfolio, equity, prepSeries, scoreAt, backtest, predict, HORIZON, prompts, fmt: { usd, pct, r2, has } };
});
