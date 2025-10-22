import React from 'react';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero text-center">
        <div className="hero-inner container">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="display-5">Austria Coffee & Vape</h1>
              <p className="lead">Exceptional coffee, curated vape flavors, and a warm community space in the heart of Austria.</p>
              <div className="hero-ctas mt-4">
                <a className="btn btn-primary btn-lg me-3" href="#menu">View Menu</a>
                <a className="btn btn-outline-light btn-lg" href="#shop">Shop Now</a>
              </div>
            </div>

            <div className="hero-media">
              <img
                className="hero-image"
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
                alt="Cup of coffee on wooden table"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="features container py-5">
        <div className="row gy-4">
          <div className="col-md-4">
            <div className="card feature-card h-100">
              <div className="card-body">
                <h5 className="card-title">Craft Coffee</h5>
                <p className="card-text">Sourced from sustainable farms and roasted to highlight unique flavor profiles.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card feature-card h-100">
              <div className="card-body">
                <h5 className="card-title">Curated Vape</h5>
                <p className="card-text">Premium vape liquids and accessories chosen for quality and flavor balance.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card feature-card h-100">
              <div className="card-body">
                <h5 className="card-title">Community Events</h5>
                <p className="card-text">Weekly tastings, barista classes, and meetups — join the community.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="menu-preview py-5 bg-light">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2>Menu Highlights</h2>
            <a className="btn btn-outline-secondary" href="/menu">Full Menu</a>
          </div>
          <div className="row">
            <div className="col-md-4">
              <div className="menu-item">
                <h5>Viennese Latte</h5>
                <p className="text-muted small">Rich espresso, steamed milk, and a hint of cocoa.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="menu-item">
                <h5>Signature Cappuccino</h5>
                <p className="text-muted small">Creamy foam and perfectly balanced espresso.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="menu-item">
                <h5>Cold Brew Nitro</h5>
                <p className="text-muted small">Slow-steeped for a smooth, bold finish.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="shop" className="cta-band text-center py-5">
        <div className="container">
          <h3>Shop our selection</h3>
          <p className="mb-3">High-quality beans and vape products — delivered to your door.</p>
          <a href="/shop" className="btn btn-lg btn-warning">Browse Shop</a>
        </div>
      </section>
    </div>
  );
}
