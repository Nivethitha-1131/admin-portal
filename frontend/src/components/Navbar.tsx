// ============================================================
// SHARED NAVBAR COMPONENT
// Shows on all pages except landing. Displays nav links and
// username avatar from sessionStorage.
// ============================================================

import React, { useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { Menu, X, LogOut, Zap } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const username = sessionStorage.getItem('username') || 'U';
  const avatarLetter = username[0].toUpperCase();

  const navLinks = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Teams', path: '/teams' },
    { label: 'Evaluation', path: '/evaluation' },
  ];

  const handleLogout = () => {
    sessionStorage.removeItem('username');
    window.location.href = '/login';
  };

  return (
    <nav className="portal-navbar">
      <div className="navbar-inner">
        {/* Brand */}
        <div className="navbar-brand">
          <Zap size={20} className="brand-icon" />
          <span className="brand-text">ADMIN PORTAL</span>
        </div>

        {/* Desktop Links */}
        <div className="navbar-links desktop-only">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'nav-link-active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="navbar-right">
          <div className="nav-avatar" title={username}>
            {avatarLetter}
          </div>
          <button className="nav-logout desktop-only" onClick={handleLogout} title="Logout">
            <LogOut size={16} />
          </button>
          <button
            className="hamburger mobile-only"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`mobile-nav-link ${location.pathname === link.path ? 'nav-link-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button className="mobile-nav-link logout-btn" onClick={handleLogout}>
            <LogOut size={14} style={{ marginRight: 6 }} /> Logout
          </button>
        </div>
      )}
    </nav>
  );
}
