import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    // In a real app we'd send `form` to an API here.
  }

  return (
    <div className="contact-page container py-5">
      <div className="row">
        <div className="col-md-6">
          <h1>Contact Us</h1>
          <p>Have questions about our coffee, events, or shop? Drop us a message and we'll get back to you shortly.</p>

          <div className="contact-details mb-4">
            <p><strong>Email:</strong> hello@austriacoffee.example</p>
            <p><strong>Phone:</strong> +43 1 234 5678</p>
            <p><strong>Address:</strong> 12 Coffee Lane, Vienna, Austria</p>
          </div>

          <h5>Opening Hours</h5>
          <ul className="opening-hours">
            <li>Mon-Fri: 8:00 — 19:00</li>
            <li>Sat: 9:00 — 18:00</li>
            <li>Sun: Closed</li>
          </ul>
        </div>

        <div className="col-md-6">
          <div className="card p-3">
            {sent ? (
              <div className="alert alert-success">Thanks! Your message has been sent.</div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input className="form-control" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea className="form-control" rows="5" value={form.message} onChange={e => setForm({...form, message: e.target.value})} required />
                </div>
                <button className="btn btn-primary" type="submit">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
