import React, { useEffect, useRef, useState, useCallback } from "react";
import "./App.css";

const navItems = ["Home", "About", "Features", "Pricing", "Blog", "Careers"];

function Logo() {
  return (
    <a className="logo" href="#home" data-testid="brand-logo" aria-label="MyFinanceOS home">
      <span className="logo-mark" aria-hidden="true">
        <span className="mark-halo" />
        <i />
        <span className="mark-shine" />
      </span>
      <span>MyFinanceOS</span>
    </a>
  );
}

function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      data-testid="theme-toggle"
    >
      <span className={`theme-toggle-icon ${dark ? "is-dark" : ""}`} aria-hidden="true">
        <span className="tt-moon" />
        <span className="tt-sun" />
      </span>
    </button>
  );
}

function Header({ dark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);
  return (
    <header className="site-header" data-testid="main-header">
      <Logo />
      <nav className="nav-pill" aria-label="Main navigation" data-testid="main-navigation">
        {navItems.map((item, index) => (
          <a className={index === 0 ? "active" : ""} href={`#${item.toLowerCase()}`} key={item} data-testid={`nav-link-${item.toLowerCase()}`}>
            {index === 0 && <span className="nav-dot" aria-hidden="true" />}{item}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <ThemeToggle dark={dark} onToggle={onToggleTheme} />
        <a className="contact-button" href="#contact" data-testid="contact-button">Contact us</a>
        <button
          type="button"
          className={`mobile-nav-toggle ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          data-testid="mobile-nav-toggle"
        >
          <span /><span /><span />
        </button>
      </div>
      <div
        id="mobile-nav-panel"
        className={`mobile-nav-panel ${menuOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        data-testid="mobile-nav-panel"
        onClick={() => setMenuOpen(false)}
      >
        <nav className="mobile-nav-list" onClick={(e) => e.stopPropagation()} aria-label="Mobile main navigation">
          {navItems.map((item, index) => (
            <a
              className={index === 0 ? "active" : ""}
              href={`#${item.toLowerCase()}`}
              key={item}
              onClick={() => setMenuOpen(false)}
              data-testid={`mobile-nav-link-${item.toLowerCase()}`}
            >
              {item}
            </a>
          ))}
          <a className="mobile-nav-contact" href="#contact" onClick={() => setMenuOpen(false)} data-testid="mobile-nav-contact">Contact us</a>
        </nav>
      </div>
    </header>
  );
}

function PhoneMockup() {
  return (
    <div className="phone-glow parallax-item" data-parallax="0.6" data-testid="phone-glow">
      <div className="phone" data-testid="phone-mockup">
        <div className="phone-screen" data-testid="phone-screen">
          <div className="phone-pill" data-testid="phone-label">JOIN THE FUTURE</div>
          <div className="phone-symbol" aria-hidden="true">
            <span className="symbol-ring" /><span className="symbol-core" /><span className="symbol-cut" />
          </div>
        </div>
      </div>
    </div>
  );
}

function BalanceCard() {
  return (
    <div className="finance-card balance-card parallax-item" data-parallax="2.4" data-testid="balance-card">
      <span className="card-kicker">Your Balance</span>
      <strong>$80<span className="obscured">...</span></strong>
      <span className="gain">+20.8%</span>
    </div>
  );
}

function WeeklyCard() {
  return (
    <div className="weekly-wrap parallax-item" data-parallax="3" data-testid="weekly-spend-card">
      <div className="finance-card weekly-card">
        <span className="weekly-amount">$27.40K <span className="weekly-per">/ week</span></span>
        <span className="pay-chip" data-testid="pay-chip">Pay</span>
      </div>
    </div>
  );
}

function ExpenseCard() {
  const bars = [44, 67, 58, 76, 52, 70, 40];
  return (
    <div className="finance-card expense-card parallax-item" data-parallax="2.6" data-testid="expense-card">
      <div className="expense-top"><span>Total expenses</span><span className="tiny-dots">•••</span></div>
      <strong>$6,850</strong>
      <div className="bar-chart" data-testid="expense-chart">
        {bars.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
      </div>
    </div>
  );
}

function Hero() {
  const stageRef = useRef(null);
  const rafRef = useRef(0);

  const handleMove = useCallback((event) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      stage.style.setProperty("--px", nx.toFixed(3));
      stage.style.setProperty("--py", ny.toFixed(3));
    });
  }, []);

  const handleLeave = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--px", "0");
    stage.style.setProperty("--py", "0");
  }, []);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return (
    <main className="hero" id="home" data-testid="hero-section">
      <div className="hero-glare" aria-hidden="true" />
      <div className="light light-top" /><div className="light light-cyan" />
      <div className="light light-left" /><div className="light light-right" />
      <div className="light light-center" />
      <div className="streak streak-one" /><div className="streak streak-two" />
      <div className="glass-frame" data-testid="glass-frame" />
      <div
        className="visual-stage"
        data-testid="visual-stage"
        ref={stageRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <BalanceCard /><WeeklyCard />
        <div className="finance-card mini-card parallax-item" data-parallax="3.4" data-testid="mini-amount-card">
          <span className="card-kicker">Dividend</span>
          <strong>+ $240.5</strong>
        </div>
        <PhoneMockup /><ExpenseCard />
      </div>
      <section className="hero-copy" aria-labelledby="hero-headline">
        <h1 id="hero-headline" data-testid="hero-headline"><span>SMARTER FINANCE</span><b>MADE SIMPLE</b></h1>
        <p data-testid="hero-description">A complete platform for managing spend, payments, investments, and<br className="desktop-break" /> forecasting—all in one place.</p>
        <div className="cta-row" data-testid="hero-cta-group">
          <button className="primary-cta" type="button" data-testid="hero-get-started-button">Get started <span>→</span></button>
          <button className="secondary-cta" type="button" data-testid="hero-download-button">Download now</button>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("nefin-theme");
    if (stored === "dark") setDark(true);
  }, []);
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("nefin-theme", dark ? "dark" : "light");
  }, [dark]);
  return (
    <div className={`app-shell ${dark ? "dark" : ""}`} data-testid="app-shell">
      <Header dark={dark} onToggleTheme={() => setDark((v) => !v)} />
      <Hero />
    </div>
  );
}
