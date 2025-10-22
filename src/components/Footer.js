import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="fc-footer">
      <div className="fc-container">
        <div className="fc-grid">
          <div className="fc-brand">
            <div className="fc-logo">☕️</div>
            <div>
              <div className="fc-title">Austria Coffee</div>
              <div className="fc-tag">Coffee • Vape • Community</div>
            </div>
          </div>

          <div className="fc-links">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/shop">Shop</Link></li>
            </ul>
          </div>

          <div className="fc-contact">
            <h4>Contact</h4>
            <p>hello@austriacoffee.example</p>
            <p> +43 1 234 5678</p>
          </div>

          <div className="fc-newsletter">
            <h4>Stay in touch</h4>
            <p>Sign up for offers and updates</p>
            <form onSubmit={(e) => e.preventDefault()} className="fc-form">
              <input type="email" placeholder="Your email" aria-label="Email" />
              <button className="btn btn-primary" type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="fc-bottom">
          <div>© {new Date().getFullYear()} Austria Coffee. All rights reserved.</div>
          <div className="fc-social">
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="fc-social-link">IG</a>
            <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="fc-social-link">FB</a>
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="fc-social-link">TW</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
