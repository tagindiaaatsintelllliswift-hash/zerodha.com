// 7 curated NSE Watchlist pages (43 live stocks total)
// Note: LTIMindtree renamed its NSE symbol from LTIM -> LTM on Feb 27, 2026.

export const WATCHLIST_PAGES = {
  1: {
    name: 'My Watchlist',
    symbols: ['LTIM', 'RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ITC', 'SBIN'],
  },
  2: {
    name: 'IT & Tech',
    symbols: ['WIPRO', 'HCLTECH', 'TECHM', 'PERSISTENT', 'COFORGE', 'MPHASIS'],
  },
  3: {
    name: 'Banking & Fin',
    symbols: ['ICICIBANK', 'KOTAKBANK', 'AXISBANK', 'INDUSINDBK', 'BAJFINANCE', 'BAJAJFINSV'],
  },
  4: {
    name: 'Auto & Mobility',
    symbols: ['MARUTI', 'M&M', 'BAJAJ-AUTO', 'EICHERMOT', 'HEROMOTOCO', 'TVSMOTOR'],
  },
  5: {
    name: 'Energy & Infra',
    symbols: ['NTPC', 'POWERGRID', 'ONGC', 'COALINDIA', 'ADANIENT', 'ADANIPORTS'],
  },
  6: {
    name: 'Pharma & FMCG',
    symbols: ['SUNPHARMA', 'DRREDDY', 'CIPLA', 'HINDUNILVR', 'NESTLEIND', 'BRITANNIA'],
  },
  7: {
    name: 'Metals & Telecom',
    symbols: ['TATASTEEL', 'HINDALCO', 'JSWSTEEL', 'BHARTIARTL', 'TITAN', 'ASIANPAINT'],
  },
};

export const ALL_WATCHLIST_SYMBOLS = Object.values(WATCHLIST_PAGES).flatMap((p) => p.symbols);
