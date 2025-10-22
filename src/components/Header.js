import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="hc-header">
      <div className="hc-container">
        <div className="hc-brand">
          <Link to="/" className="hc-logo-link" onClick={() => setOpen(false)}>
            <svg className="hc-logo" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop offset="0" stopColor="#6f4e37" />
                  <stop offset="1" stopColor="#b5651d" />
                </linearGradient>
              </defs>
              <circle cx="32" cy="32" r="30" fill="url(#g)" />
              <path d="M20 38c0-8 12-8 12-18" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
            <div className="hc-brand-text">
              <div className="hc-title">Austria Coffee</div>
              <div className="hc-sub">Coffee • Vape • Community</div>
            </div>
          </Link>
        </div>

        <button className={`hc-toggle ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span />
          <span />
          <span />
        </button>

        <nav className={`hc-nav ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <NavLink to="/" className="hc-link">Home</NavLink>
          <NavLink to="/about" className="hc-link">About</NavLink>
          <NavLink to="/menu" className="hc-link">Menu</NavLink>
          <NavLink to="/shop" className="hc-link">Shop</NavLink>
          <NavLink to="/contact" className="hc-link">Contact</NavLink>
          <div className="hc-cta">
            <NavLink to="/login" className="btn btn-outline-light btn-sm me-2">Login</NavLink>
            <NavLink to="/dashboard" className="btn btn-light btn-sm">Dashboard</NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
