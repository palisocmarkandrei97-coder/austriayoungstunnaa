import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero text-center py-5">
        <div className="container">
          <h1>About Austria Coffee</h1>
          <p className="lead">We blend tradition with innovation — excellent coffee, carefully selected vape products, and a welcoming space for our community.</p>
        </div>
      </section>

      <section className="mission container py-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2>Our mission</h2>
            <p>To create a friendly and sustainable coffeehouse where craft, community, and quality meet. We partner with ethical producers and focus on taste, education, and memorable experiences.</p>
            <ul>
              <li>Sustainably sourced beans</li>
              <li>Expertly roasted and brewed</li>
              <li>Community-driven events</li>
            </ul>
          </div>
          <div className="col-md-6">
            <div className="card about-card p-3">
              <h5>Values</h5>
              <p className="small">Transparency, quality, and respect — for our customers, our suppliers, and the environment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="timeline container py-5">
        <h3>Our story</h3>
        <div className="timeline-items">
          <div className="timeline-item">2015 — Founded by coffee lovers with a dream</div>
          <div className="timeline-item">2018 — Expanded to include curated vape products</div>
          <div className="timeline-item">2022 — Became a community hub with regular events</div>
        </div>
      </section>

      <section className="team-preview container py-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Meet our team</h3>
          <Link to="team" className="btn btn-outline-secondary">View Team</Link>
        </div>
        <div className="row">
          <div className="col-md-4">
            <div className="card p-3">
              <strong>Eva — Head Barista</strong>
              <p className="small text-muted">Specialist in espresso extraction and latte art.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3">
              <strong>Lukas — Shop Manager</strong>
              <p className="small text-muted">Curates our vape selection and manages shop operations.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3">
              <strong>Mila — Events & Community</strong>
              <p className="small text-muted">Organizes tastings, workshops, and local meetups.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-nested container py-4">
        <div className="d-flex gap-3 mb-3">
          <Link to="team" className="btn btn-sm btn-outline-primary">Team</Link>
          <Link to="story" className="btn btn-sm btn-outline-primary">Story</Link>
        </div>
        <Outlet />
      </section>
    </div>
  );
}
