import React from 'react';
import { useAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard() {
  const auth = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    auth.logout();
    navigate('/');
  }

  return (
    <div className="dashboard-page container py-5">
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div>
          <h1>Welcome back{auth.user ? `, ${auth.user.name || auth.user}` : ''}</h1>
          <p className="text-muted">Here are your quick actions and account details.</p>
        </div>
        <div>
          <button className="btn btn-outline-secondary me-2" onClick={() => navigate('/menu')}>View Menu</button>
          <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Reservations</h5>
            <p className="small text-muted">View and manage your bookings.</p>
            <button className="btn btn-sm btn-primary">My Reservations</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Saved Items</h5>
            <p className="small text-muted">Saved coffees and vape flavors.</p>
            <button className="btn btn-sm btn-primary">View Saved</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Account</h5>
            <p className="small text-muted">Update your details and preferences.</p>
            <button className="btn btn-sm btn-primary">Edit Profile</button>
          </div>
        </div>
      </div>
    </div>
  );
}
