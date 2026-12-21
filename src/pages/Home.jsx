import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div class="homepage">
      {/* Invest in everything */}
      <section class="text-center landing">
        <div class="container">
          <img class="landing-image" src="/static/images/landing.svg" alt="Online stock brokerage platform for trading and investing in stocks, futures, options, commodities, currency, ETFs, mutual funds, and bonds." />
          <h1 class="landing-heading text-center">Invest in everything</h1>
          <p class="landing-subheading text-center">
            Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.
          </p>
          <a href="https://zerodha.com/open-account/" target="_blank" rel="noreferrer" class="button" id="acop_link">Sign up for free</a>
        </div>
      </section>

      {/* Whole ecosystem */}
      <section class="ecosystem">
        <div class="container">
          <div class="row between middle">
            <div class="five columns">
              <h2>Trust with confidence</h2>
              <div class="why-us-section">
                <h3>Customer-first always</h3>
                <p>
                  That's why <span class="client-count">1.8+ crore</span> customers trust Zerodha with <span class="aum-value">~ ₹9 lakh crores</span> of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.
                </p>
              </div>
              <div class="why-us-section">
                <h3>No spam or gimmicks</h3>
                <p>
                  No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a href="https://zerodha.com/about/philosophy" target="_blank" rel="noreferrer">Our philosophies.</a>
                </p>
              </div>
              <div class="why-us-section">
                <h3>The Zerodha universe</h3>
                <p>
                  Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.
                </p>
              </div>
              <div class="why-us-section">
                <h3>Do better with money</h3>
                <p>
                  With initiatives like <a href="https://support.zerodha.com/category/trading-and-markets/kite-features/nudges/articles/what-is-nudge" target="_blank" rel="noreferrer">Nudge</a> and <a href="https://support.zerodha.com/category/console/profile/killswitch/articles/what-is-the-kill-switch" target="_blank" rel="noreferrer">Kill Switch</a>, we don't just facilitate transactions, but actively help you do better with your money.
                </p>
              </div>
            </div>
            <div class="seven columns">
              <div class="text-center">
                <a href="https://zerodha.com/products/" target="_blank" rel="noreferrer">
                  <img
                    src="/static/images/ecosystem.png"
                    alt="The Zerodha universe: Kite for investing, Console for backoffice, Coin for mutual funds, Sensibull for options, Ditto for insurance, along with Streak, smallcase and Tijori"
                    class="ecosystem-image"
                  />
                </a>
              </div>
              <ul class="text-center ecosystem-links">
                <li>
                  <a href="https://zerodha.com/products/" target="_blank" rel="noreferrer">Explore our products<i class="icon-arrow-right"></i></a>
                </li>
                <li>
                  <a class="demo-link" href="https://kite-demo.zerodha.com" target="_blank" rel="noreferrer">Try Kite demo <i class="icon-arrow-right"></i></a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Kite Connect banner */}
      <section class="kc-banner-homepage">
        <div class="kc-banner-container container">
          <img src="/static/images/kc-logo-landing.svg" alt="kite connect logo" />
          <span class="text-grey">
            Need more? Build your own trading and investing experience with Kite Connect, simple HTTP APIs to place orders, stream market data, manage your account, and more. <a href="https://zerodha.com/products/api" target="_blank" rel="noreferrer">Explore <span class="icon icon-arrow-right"></span></a>
          </span>
          <img class="kc-banner-image hide-on-mobile" src="/static/images/kc-banner-image.svg" alt="" />
        </div>
      </section>

      {/* Unbeatable pricing */}
      <section class="pricing">
        <div class="container">
          <div class="row v-align around">
            <div class="columns five">
              <h2>Unbeatable pricing</h2>
              <p>
                We pioneered the concept of discount broking and price transparency
                in India. Flat fees and no hidden charges.
              </p>
            </div>
            <div class="columns seven">
              <div class="pricing-box">
                <img src="/static/images/pricing-eq.svg" alt="₹0" />
                <p>Free account<br />opening</p>
              </div>
              <div class="pricing-box">
                <img src="/static/images/pricing-eq.svg" alt="₹0" />
                <p>Free equity delivery<br />and direct mutual funds</p>
              </div>
              <div class="pricing-box">
                <img src="/static/images/other-trades.svg" alt="₹20" />
                <p>Intraday and<br />F&amp;O</p>
              </div>
            </div>
          </div>
          <p class="pricing-link">
            <a href="https://zerodha.com/charges/" target="_blank" rel="noreferrer">See pricing <i class="icon-arrow-right"></i></a>
          </p>
        </div>
      </section>

      {/* Free and open market education */}
      <section>
        <div class="container">
          <div class="row between v-align">
            <div class="columns five text-center">
              <a href="https://zerodha.com/varsity/" target="_blank" rel="noreferrer">
                <img class="img-margin" src="/static/images/index-education.svg" alt="Varsity" />
              </a>
            </div>
            <div class="columns six">
              <h2>Free and open market education</h2>
              <p>
                Varsity, the largest online stock market education book in the world
                covering everything from the basics to advanced trading.
              </p>
              <a href="https://zerodha.com/varsity" target="_blank" rel="noreferrer">Varsity <i class="icon-arrow-right"></i></a>
              <p class="space-top">
                TradingQ&amp;A, the most active trading and investment community in
                India for all your market related queries.
              </p>
              <a href="https://tradingqna.com" target="_blank" rel="noreferrer">TradingQ&amp;A <i class="icon-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </section>

      {/* Open a Zerodha account */}
      <section class="kite-sections text-center kitefooter-container">
        <div class="mini-container">
          <h2>Open a Zerodha account</h2>
          <p class="text-grey text-med">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&amp;O trades.
          </p>
          <a href="https://zerodha.com/open-account/" target="_blank" rel="noreferrer" class="button">Sign up for free</a>
        </div>
      </section>
    </div>
  );
}
