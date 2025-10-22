import React, { useEffect, useState } from 'react';
import './Shop.css';

const STORAGE_KEY = 'austria_reservations_v1';

function loadReservations() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch { return []; }
}

export default function Reservation() {
  const [form, setForm] = useState({ name: '', email: '', date: '', time: '', party: 2 });
  const [reservations, setReservations] = useState(loadReservations());
  const [message, setMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
  }, [reservations]);

  function handleSubmit(e) {
    e.preventDefault();
    const id = Date.now();
    const entry = { id, ...form };
    setReservations(prev => [entry, ...prev]);
    setMessage({ type: 'success', text: `Reservation confirmed for ${form.name} on ${form.date} at ${form.time}.` });
    setForm({ name: '', email: '', date: '', time: '', party: 2 });
  }

  function cancel(id) {
    setReservations(prev => prev.filter(r => r.id !== id));
    setMessage({ type: 'info', text: 'Reservation canceled.' });
  }

  return (
    <div className="reservation-page container py-5">
      <div className="row">
        <div className="col-md-6">
          <h1>Make a Reservation</h1>
          <p>Reserve a table in advance. We look forward to welcoming you.</p>

          {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

          <form onSubmit={handleSubmit} className="reservation-form card p-3">
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input className="form-control" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
            <div className="row g-3">
              <div className="col-6">
                <label className="form-label">Date</label>
                <input type="date" className="form-control" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
              </div>
              <div className="col-6">
                <label className="form-label">Time</label>
                <input type="time" className="form-control" value={form.time} onChange={e => setForm({...form, time: e.target.value})} required />
              </div>
            </div>
            <div className="mb-3 mt-3">
              <label className="form-label">Party size</label>
              <input type="number" min="1" max="20" className="form-control" value={form.party} onChange={e => setForm({...form, party: Number(e.target.value)})} />
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-primary" type="submit">Confirm Reservation</button>
              <button className="btn btn-outline-secondary" type="button" onClick={() => setForm({ name:'', email:'', date:'', time:'', party:2 })}>Reset</button>
            </div>
          </form>
        </div>

        <div className="col-md-6">
          <h2>Your Reservations</h2>
          {reservations.length===0 ? (
            <p className="text-muted">No reservations yet.</p>
          ) : (
            <div className="list-group">
              {reservations.map(r => (
                <div key={r.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{r.name}</strong>
                    <div className="small text-muted">{r.date} at {r.time} — party of {r.party}</div>
                  </div>
                  <div>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => cancel(r.id)}>Cancel</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
