// ============================================================
// LOGIN PAGE
// Liquid glass card with username/password fields.
// Validates against hardcoded credentials, saves to
// sessionStorage, redirects to /dashboard on success.
// ============================================================

import React, { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { LogIn, Eye, EyeOff, Zap } from 'lucide-react';
import ParticleBackground from '../components/ParticleBackground';
import { validateCredentials } from '../data/members';

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (validateCredentials(username, password)) {
        sessionStorage.setItem('username', username.toUpperCase());
        navigate({ to: '/dashboard' });
      } else {
        setError('Invalid credentials. Access denied.');
        setLoading(false);
      }
    }, 400);
  };

  return (
    <div className="login-page">
      <ParticleBackground />
      <div className="login-center">
        <div className="login-glass fade-in">
          <div className="login-logo">
            <Zap size={28} className="login-logo-icon" />
          </div>
          <h1 className="login-title">ADMIN PORTAL</h1>
          <p className="login-subtitle">Secure Access Required</p>

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label className="form-label">USERNAME</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">PASSWORD</label>
              <div className="input-wrap">
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="pass-toggle"
                  onClick={() => setShowPass(!showPass)}
                  tabIndex={-1}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="login-error">
                ⚠ {error}
              </div>
            )}

            <button type="submit" className="login-btn neon-btn" disabled={loading}>
              {loading ? (
                <span className="btn-loading">
                  <span className="spinner" /> AUTHENTICATING...
                </span>
              ) : (
                <>
                  <LogIn size={16} />
                  <span>LOGIN</span>
                </>
              )}
            </button>
          </form>

          <div className="login-hint">
            <span>Demo: SAUVIK_DEB / sauvik@ceo</span>
          </div>
        </div>
      </div>
    </div>
  );
}
