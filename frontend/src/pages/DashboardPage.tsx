// ============================================================
// DASHBOARD PAGE
// Personalized greeting, 3 stat cards, 50 member mini cards
// with status dots, and offline detection banner.
// ============================================================

import React, { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Users, Wifi, WifiOff, Activity, UserX } from 'lucide-react';
import Navbar from '../components/Navbar';
import { MEMBERS, getStatusCounts } from '../data/members';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const username = sessionStorage.getItem('username') || '';
  const counts = getStatusCounts();

  useEffect(() => {
    if (!username) {
      navigate({ to: '/login' });
      return;
    }
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [username, navigate]);

  const statusDotColor: Record<string, string> = {
    Active: '#00f5d4',
    Offline: '#f5c518',
    'Not Started': '#ff4d6d'
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="page-main fade-in">
        {/* Offline Banner */}
        {!isOnline && (
          <div className="offline-banner">
            <WifiOff size={20} />
            <span>OOPS! NO INTERNET CONNECTION</span>
          </div>
        )}

        {/* Greeting */}
        <div className="dashboard-greeting">
          <span className="greeting-hello">HELLO,</span>
          <span className="greeting-name">{username}</span>
          <div className="greeting-line" />
        </div>

        {/* Stat Cards */}
        <div className="stat-cards-row">
          <div className="stat-card glass-card">
            <div className="stat-icon-wrap stat-total">
              <Users size={22} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{counts.total}</div>
              <div className="stat-label">Total Registrations</div>
            </div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon-wrap stat-active">
              <Activity size={22} />
            </div>
            <div className="stat-info">
              <div className="stat-value" style={{ color: '#00f5d4' }}>{counts.active}</div>
              <div className="stat-label">Active Members</div>
            </div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon-wrap stat-offline">
              <Wifi size={22} />
            </div>
            <div className="stat-info">
              <div className="stat-value" style={{ color: '#f5c518' }}>{counts.offline}</div>
              <div className="stat-label">Offline Members</div>
            </div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon-wrap stat-ns">
              <UserX size={22} />
            </div>
            <div className="stat-info">
              <div className="stat-value" style={{ color: '#ff4d6d' }}>{counts.notStarted}</div>
              <div className="stat-label">Not Started</div>
            </div>
          </div>
        </div>

        {/* Member List */}
        <div className="section-header">
          <h2 className="section-title">MEMBER DIRECTORY</h2>
          <span className="section-count">{MEMBERS.length} members</span>
        </div>
        <div className="member-grid">
          {MEMBERS.map(member => (
            <div key={member.id} className="member-mini-card glass-card">
              <div className="mini-avatar">{member.avatarInitial}</div>
              <div className="mini-info">
                <div className="mini-name">{member.name}</div>
                <div className="mini-id">{member.id}</div>
              </div>
              <span
                className="mini-status-dot"
                style={{ background: statusDotColor[member.status] }}
                title={member.status}
              />
            </div>
          ))}
        </div>
      </main>

      <footer className="portal-footer">
        <span>© {new Date().getFullYear()} Admin Portal · Built with <span className="footer-heart">♥</span> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'admin-portal')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            caffeine.ai
          </a>
        </span>
      </footer>
    </div>
  );
}
