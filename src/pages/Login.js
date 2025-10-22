import React, { useState } from 'react';
import { useAuth } from '../utils/auth';
import { useNavigate, useLocation } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  function handleSubmit(e) {
    e.preventDefault();
    auth.login(email || 'guest');
    if (remember) localStorage.setItem('austria_remember', email);
    navigate(from, { replace: true });
  }

  return (
    <div className="login-page d-flex align-items-center justify-content-center py-5">
      <div className="login-card card p-4">
        <h2 className="mb-3">Sign in</h2>
        <p className="text-muted small">Use your account to access the dashboard and member perks.</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <input id="remember" type="checkbox" className="form-check-input me-2" checked={remember} onChange={e => setRemember(e.target.checked)} />
              <label htmlFor="remember" className="form-check-label">Remember me</label>
            </div>
            <button type="button" className="btn btn-link small p-0">Forgot password?</button>
          </div>

          <button className="btn btn-primary w-100 mb-3" type="submit">Sign in</button>

          <div className="text-center small text-muted mb-2">or continue with</div>
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-outline-secondary w-100">Sign in with Google</button>
            <button type="button" className="btn btn-outline-secondary w-100">Sign in with Facebook</button>
          </div>
        </form>
      </div>
    </div>
  );
}
