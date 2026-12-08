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

## Canadian stocks (TSX and TSX Venture)
Finnhub's and Twelve Data's free plans don't include Toronto, so TSX data comes from a free GitHub Action in this repo (`.github/workflows/tsx-data.yml` runs `stocks/tsx/fetch_tsx.py`). About every 20 minutes during market hours it fetches, for each ticker in `stocks/tsx/symbols.txt`: two years of daily prices, today's 5-minute prices, the company description, key figures (P/E, dividend, margins…), analyst ratings and price target, earnings history and next date, and recent news. It publishes them to the repo's `data` branch, and the site reads them from there.
- TSX prices are delayed by up to ~20 minutes (GitHub sometimes runs scheduled jobs late). No key is needed to view them.
- **Add a stock** on the Predictions tab: pick TSX or TSX Venture, type the ticker (e.g. `SHOP`, `RCI.B`) and press Add. Tickers already in the list are added instantly. For a new ticker, either save a GitHub token in Settings → TSX data (fine-grained, this repo only, Contents: Read and write) so Add appends it to `symbols.txt` for you, or edit that file on GitHub yourself. The Action runs on that change, and the stock appears about 2 minutes later.
- **Choose your TSX source** in Settings → TSX data: Auto (default), the GitHub Action feed, Financial Modeling Prep, EODHD, Alpha Vantage, or Twelve Data. Each has a free key except Twelve Data, whose free plan excludes Toronto. **Test TSX sources** looks up RY (Royal Bank) with each one and shows which work with your keys. Auto uses the first that works. Free plans change and not all include Toronto: EODHD gives about a year of prices (20 lookups a day), Alpha Vantage gives 100 days (25 a day, too short for the forecast), and FMP gives the most if your plan covers Toronto. Lookups are saved for the day to stay inside the limits.
- TSX stocks are compared with XIU (the TSX 60 fund) instead of SPY.
- First run: open the repo's **Actions** tab, choose **TSX data**, then **Run workflow**. If Actions are off, enable them there first. GitHub pauses scheduled jobs in repos with no commits for 60 days; run it once by hand to restart.
- The data source is Yahoo Finance's public (unofficial) endpoints, which can change without notice. If a ticker fails, its file keeps its last data plus an `error` note.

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

## Languages

Settings → Language switches the whole desk between English, Cantonese (廣東話, Traditional characters, Hong Kong wording), Mandarin (國語, Traditional characters, Taiwan wording) and Southern Vietnamese (Tiếng Việt miền Nam). The desk's read, the reasons a stock may rise or fall, the predictions, the plan and the lessons are all translated (`i18n.js`). News headlines stay in their original language, each with a Translate link. Prices stay in each stock's own currency: CAD for TSX, USD for US.
