import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function liveMarketPlugin() {
  let cache = {
    timestamp: 0,
    data: null,
  };

  const HEADERS = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    Accept: 'application/json',
  };

  // All 43 NSE symbols across 7 Kite Watchlist pages (LTIM maps to live NSE ticker LTM)
  const ALL_KEYS = [
    'LTIM', 'RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ITC', 'SBIN',
    'WIPRO', 'HCLTECH', 'TECHM', 'PERSISTENT', 'COFORGE', 'MPHASIS',
    'ICICIBANK', 'KOTAKBANK', 'AXISBANK', 'INDUSINDBK', 'BAJFINANCE', 'BAJAJFINSV',
    'MARUTI', 'M&M', 'BAJAJ-AUTO', 'EICHERMOT', 'HEROMOTOCO', 'TVSMOTOR',
    'NTPC', 'POWERGRID', 'ONGC', 'COALINDIA', 'ADANIENT', 'ADANIPORTS',
    'SUNPHARMA', 'DRREDDY', 'CIPLA', 'HINDUNILVR', 'NESTLEIND', 'BRITANNIA',
    'TATASTEEL', 'HINDALCO', 'JSWSTEEL', 'BHARTIARTL', 'TITAN', 'ASIANPAINT',
  ];

  const EXCHANGE_MAP = { LTIM: 'LTM' };

  async function fetchFromGroww(sym) {
    const enc = encodeURIComponent(EXCHANGE_MAP[sym] || sym);
    const res = await fetch(
      `https://groww.in/v1/api/stocks_data/v1/tr_live_prices/exchange/NSE/segment/CASH/${enc}/latest`,
      { headers: HEADERS }
    );
    if (!res.ok) return null;
    const d = await res.json();
    const price = d.ltp || d.close;
    if (!price) return null;
    return {
      price,
      close: d.close || price,
      open: d.open || price,
      high: d.high || price,
      low: d.low || price,
      volume: d.volume || 0,
      yearHigh: d.yearHighPrice,
      yearLow: d.yearLowPrice,
      dayChange: d.dayChange,
      dayChangePerc: d.dayChangePerc,
      source: 'GROWW_NSE',
    };
  }

  async function fetchFromYahoo(yahooSym) {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${yahooSym}?interval=1d`,
      { headers: HEADERS }
    );
    if (!res.ok) return null;
    const d = await res.json();
    const meta = d.chart?.result?.[0]?.meta;
    if (!meta || !meta.regularMarketPrice) return null;
    const price = meta.regularMarketPrice;
    const close = meta.chartPreviousClose || meta.previousClose || price;
    return {
      price,
      close,
      open: meta.regularMarketDayOpen || price,
      high: meta.regularMarketDayHigh || price,
      low: meta.regularMarketDayLow || price,
      volume: meta.regularMarketVolume || 0,
      yearHigh: meta.fiftyTwoWeekHigh,
      yearLow: meta.fiftyTwoWeekLow,
      dayChange: parseFloat((price - close).toFixed(2)),
      dayChangePerc: close > 0 ? parseFloat((((price - close) / close) * 100).toFixed(2)) : 0,
      source: 'YAHOO_NSE',
    };
  }

  async function fetchLiveQuotes() {
    const now = Date.now();
    if (cache.data && now - cache.timestamp < 2500) {
      return cache.data;
    }

    const quotes = {};

    await Promise.allSettled(
      ALL_KEYS.map(async (key) => {
        const yahooSym = `${encodeURIComponent(EXCHANGE_MAP[key] || key)}.NS`;
        try {
          let quote = await fetchFromGroww(key);
          if (!quote) quote = await fetchFromYahoo(yahooSym);
          if (quote) quotes[key] = quote;
        } catch (e) {
          try {
            const fallback = await fetchFromYahoo(yahooSym);
            if (fallback) quotes[key] = fallback;
          } catch (_) {
            // ignore
          }
        }
      })
    );

    const INDICES = [
      { key: 'NIFTY 50', sym: '%5ENSEI' },
      { key: 'SENSEX', sym: '%5EBSESN' },
    ];

    await Promise.allSettled(
      INDICES.map(async ({ key, sym }) => {
        try {
          const quote = await fetchFromYahoo(sym);
          if (quote) quotes[key] = quote;
        } catch (e) {
          // ignore
        }
      })
    );

    cache = {
      timestamp: now,
      data: {
        success: true,
        source: 'LIVE_NSE_BSE_DUAL_FREE_API',
        timestamp: new Date().toISOString(),
        count: Object.keys(quotes).length,
        quotes,
      },
    };

    return cache.data;
  }

  const handler = async (req, res, next) => {
    if (req.url && req.url.startsWith('/api/market-quotes')) {
      try {
        const data = await fetchLiveQuotes();
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.end(JSON.stringify(data));
      } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: err.message }));
      }
      return;
    }
    next();
  };

  return {
    name: 'live-market-data-middleware',
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}

export default defineConfig({
  plugins: [react(), liveMarketPlugin()],
  resolve: {
    alias: {
      // Setup aliases if needed
    }
  }
});
