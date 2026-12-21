export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const HEADERS = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    Accept: 'application/json',
  };

  // LTIMindtree renamed ticker to LTM on NSE (Feb 27, 2026)
  const STOCKS = [
    { key: 'LTIM', groww: 'LTM', yahoo: 'LTM.NS' },
    { key: 'RELIANCE', groww: 'RELIANCE', yahoo: 'RELIANCE.NS' },
    { key: 'TCS', groww: 'TCS', yahoo: 'TCS.NS' },
    { key: 'HDFCBANK', groww: 'HDFCBANK', yahoo: 'HDFCBANK.NS' },
    { key: 'INFY', groww: 'INFY', yahoo: 'INFY.NS' },
    { key: 'ITC', groww: 'ITC', yahoo: 'ITC.NS' },
    { key: 'SBIN', groww: 'SBIN', yahoo: 'SBIN.NS' },
  ];

  const quotes = {};

  async function fetchFromGroww(growwSym) {
    const r = await fetch(
      `https://groww.in/v1/api/stocks_data/v1/tr_live_prices/exchange/NSE/segment/CASH/${growwSym}/latest`,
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
      yearHigh: meta.fiftyTwoWeekHigh,
      yearLow: meta.fiftyTwoWeekLow,
      dayChange: parseFloat((price - close).toFixed(2)),
      dayChangePerc: close > 0 ? parseFloat((((price - close) / close) * 100).toFixed(2)) : 0,
      source: 'YAHOO_NSE',
    };
  }

  try {
    // 1. Fetch individual stocks (Primary: Groww NSE Live, Automatic Fallback: Yahoo Finance v8)
    await Promise.allSettled(
      STOCKS.map(async ({ key, groww, yahoo }) => {
        try {
          let quote = await fetchFromGroww(groww);
          if (!quote) {
            quote = await fetchFromYahoo(yahoo);
          }
          if (quote) {
            quotes[key] = quote;
          }
        } catch (e) {
          try {
            const fallback = await fetchFromYahoo(yahoo);
            if (fallback) quotes[key] = fallback;
          } catch (_) {
            // ignore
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
          if (quote) {
            quotes[key] = quote;
          }
        } catch (e) {
          // ignore
        }
      })
    );

    // Cache on edge for 2 seconds for near-instant live quotes without rate limits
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
