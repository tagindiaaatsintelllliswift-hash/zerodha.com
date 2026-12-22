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
  const r = await fetch(
    `https://groww.in/v1/api/stocks_data/v1/tr_live_prices/exchange/NSE/segment/CASH/${enc}/latest`,
    { headers: HEADERS }
  );
  if (!r.ok) return null;
  const d = await r.json();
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
  const r = await fetch(
    `https://query1.finance.yahoo.com/v8/finance/chart/${yahooSym}?interval=1d`,
    { headers: HEADERS }
  );
  if (!r.ok) return null;
  const d = await r.json();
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

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Content-Type'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const quotes = {};

  try {
    // Allow optional ?symbols=SYM1,SYM2 filtering; default = all 43 stocks
    const requestedParam = req.query?.symbols;
    const targetKeys = requestedParam
      ? String(requestedParam)
          .split(',')
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean)
      : ALL_KEYS;

    // 1. Fetch stocks in parallel (Primary: Groww NSE Live, Fallback: Yahoo Finance v8)
    await Promise.allSettled(
      targetKeys.map(async (key) => {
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
            // ignore single symbol error
          }
        }
      })
    );

    // 2. Fetch live indices via Yahoo Finance v8 API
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

    res.setHeader('Cache-Control', 's-maxage=2, stale-while-revalidate=8');
    res.status(200).json({
      success: true,
      source: 'LIVE_NSE_BSE_DUAL_FREE_API',
      timestamp: new Date().toISOString(),
      count: Object.keys(quotes).length,
      quotes,
    });
  } catch (err) {
    res.status(500).json({ error: err.message, success: false });
  }
}
