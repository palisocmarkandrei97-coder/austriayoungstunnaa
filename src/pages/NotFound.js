import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="notfound-page d-flex align-items-center justify-content-center">
      <div className="text-center">
        <div className="nf-emoji">☕️</div>
        <h1>Uh-oh — we couldn't find that page</h1>
        <p className="text-muted">The page might have moved or the URL is incorrect. Try returning home or exploring our menu.</p>
        <div className="mt-3">
          <Link to="/" className="btn btn-primary me-2">Home</Link>
          <Link to="/menu" className="btn btn-outline-secondary">Menu</Link>
        </div>
      </div>
    </div>
  );
}
