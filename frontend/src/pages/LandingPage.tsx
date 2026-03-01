// ============================================================
// LANDING PAGE (index route)
// Typewriter animation for "ADMIN PORTAL", then fade out
// and redirect to /login after ~3.5 seconds.
// ============================================================

import React, { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import ParticleBackground from '../components/ParticleBackground';

const TITLE = 'ADMIN PORTAL';

export default function LandingPage() {
  const navigate = useNavigate();
  const [displayed, setDisplayed] = useState('');
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let charIdx = 0;
    const typeInterval = setInterval(() => {
      charIdx++;
      setDisplayed(TITLE.slice(0, charIdx));
      if (charIdx >= TITLE.length) {
        clearInterval(typeInterval);
        // Start fade after typing completes
        setTimeout(() => {
          setFading(true);
          setTimeout(() => {
            navigate({ to: '/login' });
          }, 700);
        }, 800);
      }
    }, 100);

    return () => clearInterval(typeInterval);
  }, [navigate]);

  return (
    <div className="landing-page">
      <ParticleBackground />
      <div className={`landing-content ${fading ? 'fade-out' : 'fade-in'}`}>
        <div className="landing-glass">
          <div className="landing-subtitle">WELCOME TO</div>
          <h1 className="landing-title">
            {displayed}
            <span className="cursor-blink">|</span>
          </h1>
          <div className="landing-tagline">Command Center · Analytics · Teams</div>
        </div>
      </div>
    </div>
  );
}
