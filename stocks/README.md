# Stock Desk

A calm, beginner-friendly stock app that slows you down before you buy. It's a static site: three files, no server, no build step.

```
index.html   the app: Home, stock pages, Ideas, Plan a trade, Portfolio, Learn, Settings
core.js      shared rules engine (same as the Crypto Trading Desk)
stocks.js    stock rules: full read, weekly predictions + backtest, second opinion, portfolio review
stocks.test.js   node --test stocks.test.js
```

## Put it on GitHub Pages
1. Create a new public repository, for example `stock-desk`.
2. Upload `index.html`, `core.js` and `stocks.js` to the top level, then commit.
3. Go to Settings → Pages → Deploy from a branch → `main` / root → Save.
4. Open `https://YOUR-USERNAME.github.io/stock-desk/`.

## Go live (free, about 4 minutes)
The site opens on clearly labelled **sample data** until you add two free keys under Settings (the gear icon):
- **Finnhub** (finnhub.io/register): live prices over WebSocket, quotes, earnings dates and surprises, company profiles, news, search.
- **Twelve Data** (twelvedata.com/register): daily price history for charts, averages, RSI, ATR and the backtests.

Keys are saved only in your browser and sent only to their own service. The free Twelve Data plan allows 8 history downloads a minute, so the first load of a 15-stock watchlist takes about two minutes. History is then saved for the day.

## What it does
- **Home:** the S&P 500, Nasdaq 100, Dow and small-cap funds, plus your watchlist with sparklines and live prices.
- **Stock page:** a price chart (1D intraday plus 1M–2Y, touch crosshair, optional 50/200-day averages) and **the desk's read**. That read is prompt 6, filled in automatically: trend, strength against the S&P 500, earnings inside your hold, and a gap-aware invalidation level with a maximum position size. Also key stats, earnings with past reactions, and news.
- **Company info on the stock page:** an About section (Wikipedia summary, exchange, listing date, market cap), fundamentals explained in plain words (P/E, EPS, growth, margins, dividend, debt), analyst ratings and their trend, a live trade tape, four quarters of earnings beats and misses with next quarter's estimates, insider buying and selling, competitors with live prices, and 14 days of news with thumbnails.
- **Home** also shows the biggest movers in your list today and general market headlines.
- **Predictions:** a forecast that teaches itself. It replays two years of history one day at a time. Each day it predicts every watchlist stock's next 5 trading days using only what was known then, checks the real price a week later, measures the miss and corrects its weights. Inputs: trend, strength against the S&P 500, momentum, RSI, volatility, volume, and the mood of company and market news headlines (scored with a finance word list and remembered in your browser, so news coverage grows each day you open the site). The tab shows a chart of actual prices against what it predicted a week earlier, next week's forecast with a likely range, whether it is beating simple guessing ("Is it learning?"), what it learned, and a real-world scorecard of saved forecasts graded a week later.
- **Rule-based leans** (below the forecast): every watchlist stock leans up, down or neither for the next trading week. Each shows a walk-forward hit rate next to how often the stock rose anyway, and your own leans are graded after a week.
- **Plan a trade:** prompts 2 and 3 in four steps. You get a stop below the recent low plus half a day's move, a first target, the share count for 1% risk, and an earnings-gap size cut. It says "Better to wait" when the reward is too small or the read says wait. Prompt 4 ("Argue against it") is built in.
- **Portfolio:** live total and allocation, and a review (prompt 5) covering stops, sector concentration, market correlation, the biggest risk and one change.
- **Learn:** a step-by-step guide, rules for beginners, a glossary, and how to get the keys.
- **Copy for Claude** buttons fill the original prompts with live numbers.

Live behaviour: trades stream over Finnhub's WebSocket while the market is open (a green pulsing dot shows the seconds since the last trade, and the price flashes green or red). The stock you're viewing re-quotes every 15 seconds if the stream goes quiet, the 1D chart grows with every trade, news refreshes every 5 minutes, other quotes refresh every minute, scores re-run every 10 seconds, and history refreshes each new trading day.

Decision aid, not financial advice.
