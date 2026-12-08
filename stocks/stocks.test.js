const assert = require('node:assert');
const test = require('node:test');
const S = require('./stocks.js');

const today = new Date('2026-12-07T12:00:00');
const spy = S.sampleDaily('SPY', 520, today);
const trend = (drift, seed = 1) => { // deterministic trending series on SPY's dates
  let p = 100, s = seed; return spy.map(k => { s = (s * 16807) % 2147483647; const o = p; p = p * (1 + drift + (s / 2147483647 - 0.5) * 0.02); return { d: k.d, o, h: Math.max(o, p) * 1.005, l: Math.min(o, p) * 0.995, c: p, v: 1e6 }; });
};

test('trading days skip weekends', () => {
  assert.strictEqual(S.tradingDaysBetween('2026-12-04', '2026-12-07'), 1); // Fri -> Mon
  assert.strictEqual(S.tradingDaysBetween('2026-12-07', '2026-12-14'), 5);
});

test('earnings moves: before open vs after close', () => {
  const d = [{ d: '2026-01-05', c: 100 }, { d: '2026-01-06', c: 110 }, { d: '2026-01-07', c: 99 }];
  const m = S.earningsMoves(d, [{ date: '2026-01-06', hour: 'bmo' }, { date: '2026-01-06', hour: 'amc' }]);
  assert.ok(Math.abs(m.find(x => x.move > 0).move - 0.1) < 1e-9);
  assert.ok(Math.abs(m.find(x => x.move < 0).move + 0.1) < 1e-9);
});

test('analyze fills prompt 6 from data', () => {
  const a = S.analyze(trend(0.003), spy, { ticker: 'UPP', nextEarnings: '2026-12-10', today: '2026-12-07', reports: [], holdingDays: 15, maxLossPct: 1 });
  assert.strictEqual(a.read.steps.length, 5);
  assert.strictEqual(a.earningsDays, 3);
  assert.ok(a.stats.hi52 >= a.stats.price && a.stats.corr !== null);
});

test('predict: strong uptrend RISE, downtrend FALL; earnings + lagging -> NEUTRAL', () => {
  const up = S.predict(trend(0.004), spy), dn = S.predict(trend(-0.004, 5), spy);
  assert.strictEqual(up.signal, 'RISE'); assert.strictEqual(dn.signal, 'FALL');
  assert.ok(up.bt.rise.n > 50);
  const lag = S.predict(trend(-0.004, 5), spy, { earningsDays: 2 });
  assert.strictEqual(lag.signal, 'NEUTRAL'); assert.ok(lag.earnings);
});

test('backtest uses no future data', () => {
  const d = trend(0.002), P = S.prep(d, spy), s = S.scoreAt(P, 300).score;
  const d2 = d.map((k, i) => (i > 300 ? { ...k, c: k.c * 3 } : k));
  assert.strictEqual(S.scoreAt(S.prep(d2, spy), 300).score, s);
});

test('challenge and portfolio', () => {
  const a = S.analyze(trend(-0.003), spy, { ticker: 'DN', nextEarnings: '2026-12-09', today: '2026-12-07', reports: [] });
  const c = S.challenge({ side: 'long', thesis: 'it will moon', ticker: 'DN', a, earningsDays: 2 });
  assert.strictEqual(c.top3.length, 3); assert.ok(c.conviction <= 3);
  const p = S.portfolio([{ ticker: 'AAA', shares: 10, price: 100, value: 1000, cost: 90 }, { ticker: 'BBB', shares: 5, price: 200, value: 1000, cost: 210, stop: 180 }], 20, { AAA: { sector: 'Technology' }, BBB: { sector: 'Technology' } });
  assert.match(p.change, /AAA/);
  assert.match(p.steps[1].text, /Technology/);
});

test('sample data is deterministic and weekday-only', () => {
  const a = S.sampleDaily('AAPL', 50, today), b = S.sampleDaily('AAPL', 50, today);
  assert.deepStrictEqual(a, b);
  assert.ok(a.every(k => ![0, 6].includes(S.day(k.d).getDay())));
});

test('news sentiment reads finance headlines', () => {
  assert.ok(S.sentiment('Apple beats estimates, shares surge to record').score > 0.5);
  assert.ok(S.sentiment('Tesla misses, stock plunges on weak demand').score < -0.5);
  assert.ok(S.sentiment('Company did not miss targets').score > 0);
  const m = S.newsByDay([{ datetime: Date.parse('2026-12-07T15:00:00') / 1000, headline: 'Upgrade lifts shares' }, { datetime: Date.parse('2026-12-07T16:00:00') / 1000, headline: 'Upgrade lifts shares' }]);
  assert.strictEqual(m['2026-12-07'].n, 1); // duplicate headline counted once
});

test('learner teaches itself: finds the news signal and beats guessing', () => {
  // prices drift in the direction of each week's news mood
  let p = 100, seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sent = {}, daily = spy.map((k, i) => { const mood = Math.sin(i / 6); if (i % 1 === 0) sent[k.d] = { s: mood * 2, n: 2 }; const o = p; p *= 1 + mood * 0.006 + (rnd() - 0.5) * 0.012; return { d: k.d, o, h: p, l: p, c: p, v: 1e6 }; });
  const r = S.teach([{ sym: 'NEWS', daily, sent }], spy, null);
  const news = r.learned.find(x => x.key === 'news');
  assert.ok(news.w > 0, 'learns that good news means up');
  assert.ok(r.stats.mae < r.stats.maeBase, `beats the usual-move baseline (${r.stats.mae} vs ${r.stats.maeBase})`);
  assert.ok(r.stats.hit > 0.6);
  assert.ok(r.curve.length > 5 && Number.isFinite(r.forecasts.NEWS.pred));
});

test('learner uses no future data', () => {
  const d = trend(0.001, 3), a = S.teach([{ sym: 'X', daily: d }], spy);
  const d2 = d.map((k, i) => (i > 400 ? { ...k, c: k.c * 2 } : k));
  const b = S.teach([{ sym: 'X', daily: d2 }], spy);
  assert.strictEqual(a.out.X.preds[390], b.out.X.preds[390]);
  assert.notStrictEqual(a.out.X.preds[480], b.out.X.preds[480]);
});
