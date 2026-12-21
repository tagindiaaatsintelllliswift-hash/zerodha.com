import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { LogOut, User } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, logout, user } = useContext(AppContext);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Click outside to close menu dropdown
  useEffect(() => {
    const handleOutsideClick = (e) => {
      const menu = document.getElementById('menu');
      const btn = document.getElementById('menu_btn');
      if (menuOpen && menu && btn && !menu.contains(e.target) && !btn.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('click', handleOutsideClick);
    return () => window.removeEventListener('click', handleOutsideClick);
  }, [menuOpen]);

  const toggleMenu = (e) => {
    e.stopPropagation();
    setMenuOpen((prev) => !prev);
  };

  return (
    <header className="navbar z-navbar">
      <div className="container z-navbar-inner">
        <Link to="/" className="z-logo-link" aria-label="Zerodha Home">
          <img className="z-logo-img" src="/static/images/logo.svg" alt="Zerodha logo" />
        </Link>

        <nav className="z-nav-right" role="navigation" aria-label="main navigation">
          <ul className="z-nav-links">
            <li className="hide-on-small">
              {isAuthenticated ? (
                <Link to="/kite" className="z-nav-kite-btn">Kite Trading</Link>
              ) : (
                <a href="https://zerodha.com/open-account/" target="_blank" rel="noreferrer">Signup</a>
              )}
            </li>
            <li className="hide-on-small">
              <a href="https://zerodha.com/about/" target="_blank" rel="noreferrer">About</a>
            </li>
            <li className="hide-on-small">
              <a href="https://zerodha.com/products/" target="_blank" rel="noreferrer">Products</a>
            </li>
            <li className="hide-on-small">
              <a href="https://zerodha.com/pricing/" target="_blank" rel="noreferrer">Pricing</a>
            </li>
            <li className="hide-on-small">
              <a href="https://support.zerodha.com/" target="_blank" rel="noreferrer">Support</a>
            </li>

            {isAuthenticated ? (
              <li className="hide-on-small">
                <span className="z-user-chip">
                  <User size={13} color="#387ed1" />
                  <strong>{user.name.split(' ')[0]}</strong> ({user.userId})
                  <LogOut
                    size={13}
                    style={{ cursor: 'pointer', marginLeft: '4px' }}
                    onClick={logout}
                    title="Logout"
                  />
                </span>
              </li>
            ) : (
              <li className="hide-on-small">
                <Link to="/login" className="z-nav-login-btn">Login</Link>
              </li>
            )}

            <li className="z-menu-li">
              <button
                type="button"
                id="menu_btn"
                className="z-menu-btn"
                title="Menu"
                aria-label="Menu"
                aria-expanded={menuOpen}
                onClick={toggleMenu}
              >
                <span id="nav-icon3" className={menuOpen ? 'open' : ''}>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
              </button>

              <div id="menu" className={`navbar-menu text-left ${menuOpen ? 'show' : ''}`}>
                <ul className="navbar-links show-on-mobile">
                  {isAuthenticated ? (
                    <li><Link to="/kite">Kite Platform</Link></li>
                  ) : (
                    <li><a href="https://zerodha.com/open-account/" target="_blank" rel="noreferrer">Signup</a></li>
                  )}
                  <li><a href="https://zerodha.com/about/" target="_blank" rel="noreferrer">About</a></li>
                  <li><a href="https://zerodha.com/products/" target="_blank" rel="noreferrer">Products</a></li>
                  <li><a href="https://zerodha.com/pricing/" target="_blank" rel="noreferrer">Pricing</a></li>
                  <li><a href="https://support.zerodha.com/" target="_blank" rel="noreferrer">Support</a></li>
                  {isAuthenticated ? (
                    <li><a href="#logout" onClick={(e) => { e.preventDefault(); logout(); }}>Logout</a></li>
                  ) : (
                    <li><Link to="/login">Login</Link></li>
                  )}
                </ul>

                <div className="row between v-align products-list" style={{ padding: '20px' }}>
                  <div className="three columns">
                    <Link className="text-center" to="/kite">
                      <img src="/static/images/products/kite-logo.svg" style={{ maxHeight: '35px' }} alt="Kite" /><br />
                      <span><strong>Kite</strong></span>
                      <br className="hide-on-small" />
                      <span className="text-light-grey text-12 hide-on-small">Trading platform</span>
                    </Link>
                  </div>
                  <div className="three columns">
                    <Link className="text-center" to="/console">
                      <img src="/static/images/products/console.svg" style={{ maxHeight: '35px' }} alt="Console" /><br />
                      <span><strong>Console</strong></span>
                      <br className="hide-on-small" />
                      <span className="text-light-grey text-12 hide-on-small">Backoffice dashboard</span>
                    </Link>
                  </div>
                  <div className="three columns">
                    <Link className="text-center" to="/coin">
                      <img src="/static/images/products/coin.svg" style={{ maxHeight: '35px' }} alt="Coin" /><br />
                      <span><strong>Coin</strong></span>
                      <br className="hide-on-small" />
                      <span className="text-light-grey text-12 hide-on-small">Mutual funds</span>
                    </Link>
                  </div>
                  <div className="three columns">
                    <a className="text-center" href="https://zerodha.com/varsity/" target="_blank" rel="noreferrer">
                      <img src="/static/images/products/varsity.png" style={{ maxHeight: '35px' }} alt="Varsity" /><br />
                      <span><strong>Varsity</strong></span>
                      <br className="hide-on-small" />
                      <span className="text-light-grey text-12 hide-on-small">Market education</span>
                    </a>
                  </div>
                </div>

                <div className="row between v-align products-list" style={{ padding: '0 20px 20px 20px', borderTop: 'none' }}>
                  <div className="three columns">
                    <a className="text-center" href="https://kite.trade/" target="_blank" rel="noreferrer">
                      <img src="/static/images/products/kite-connect.svg" style={{ maxHeight: '30px' }} alt="Kite Connect" /><br />
                      <span><strong>Kite Connect API</strong></span>
                    </a>
                  </div>
                  <div className="three columns">
                    <a className="text-center" href="https://sensibull.com/" target="_blank" rel="noreferrer">
                      <span style={{ fontSize: '24px' }}>🐂</span><br />
                      <span><strong>Sensibull</strong></span>
                      <br />
                      <span className="text-light-grey text-12 hide-on-small">Options strategy</span>
                    </a>
                  </div>
                  <div className="three columns">
                    <a className="text-center" href="https://streak.tech/" target="_blank" rel="noreferrer">
                      <span style={{ fontSize: '24px' }}>⚡</span><br />
                      <span><strong>Streak</strong></span>
                      <br />
                      <span className="text-light-grey text-12 hide-on-small">Algo backtesting</span>
                    </a>
                  </div>
                  <div className="three columns">
                    <Link className="text-center" to="/admin">
                      <span style={{ fontSize: '24px' }}>⚙️</span><br />
                      <span><strong>Admin Portal</strong></span>
                    </Link>
                  </div>
                </div>

                <div className="menu-footer">
                  <div className="row between">
                    <div className="seven columns">
                      <div className="row between">
                        <div className="six columns">
                          <p><strong>Utilities</strong></p>
                          <a href="https://zerodha.com/brokerage-calculator/" target="_blank" rel="noreferrer">Brokerage Calculator</a>
                          <a href="https://zerodha.com/margin-calculator/" target="_blank" rel="noreferrer">Margin Calculator</a>
                          <a href="https://zerodha.com/calculators/sip-calculator/" target="_blank" rel="noreferrer">SIP Calculator</a>
                        </div>
                        <div className="six columns">
                          <p><strong>Ecosystem Partners</strong></p>
                          <a href="https://smallcase.com" target="_blank" rel="noreferrer">smallcase theme investing</a>
                          <a href="https://ditto.com" target="_blank" rel="noreferrer">Ditto insurance advisory</a>
                          <a href="https://tijori.com" target="_blank" rel="noreferrer">Tijori stock insights</a>
                        </div>
                      </div>
                    </div>
                    <div className="five columns education hide-on-small">
                      <p><strong>Quick Links</strong></p>
                      <Link to="/kite">🚀 Active Trading Room (Kite)</Link>
                      <Link to="/console">📊 Backoffice Portfolio (Console)</Link>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
