// ============================================================
// EVALUATION PAGE
// Three tabbed sections: Eval1 (team checkboxes), Eval2
// (individual checkboxes), Eval3 (summary cards).
// Selections persisted in sessionStorage.
// ============================================================

import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import { TEAMS, MEMBERS } from '../data/members';
import type { Team, Member } from '../data/members';

type EvalTab = 1 | 2 | 3;

function loadFromSession<T>(key: string, fallback: T): T {
  try {
    const raw = sessionStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch { /* ignore */ }
  return fallback;
}

const statusDotColor: Record<string, string> = {
  Active: '#00f5d4',
  Offline: '#f5c518',
  'Not Started': '#ff4d6d'
};

export default function EvaluationPage() {
  const navigate = useNavigate();
  const username = sessionStorage.getItem('username');

  useEffect(() => {
    if (!username) navigate({ to: '/login' });
  }, [username, navigate]);

  const [activeTab, setActiveTab] = useState<EvalTab>(1);
  const [prevTab, setPrevTab] = useState<EvalTab>(1);
  const [animating, setAnimating] = useState(false);

  // Eval 1 state
  const [selectedTeams, setSelectedTeams] = useState<string[]>(() =>
    loadFromSession<string[]>('selectedTeams', [])
  );
  const [teamSearch, setTeamSearch] = useState('');

  // Eval 2 state
  const [selectedIndividuals, setSelectedIndividuals] = useState<string[]>(() =>
    loadFromSession<string[]>('selectedIndividuals', [])
  );
  const [indSearch, setIndSearch] = useState('');

  // Eval 3 state
  const [summaryTeamSearch, setSummaryTeamSearch] = useState('');
  const [summaryIndSearch, setSummaryIndSearch] = useState('');

  const switchTab = (tab: EvalTab) => {
    if (tab === activeTab) return;
    setAnimating(true);
    setPrevTab(activeTab);
    setTimeout(() => {
      setActiveTab(tab);
      setAnimating(false);
    }, 200);
  };

  // Persist selections
  useEffect(() => {
    sessionStorage.setItem('selectedTeams', JSON.stringify(selectedTeams));
  }, [selectedTeams]);

  useEffect(() => {
    sessionStorage.setItem('selectedIndividuals', JSON.stringify(selectedIndividuals));
  }, [selectedIndividuals]);

  const toggleTeam = (teamId: string, checked: boolean) => {
    setSelectedTeams(prev =>
      checked ? [...prev, teamId] : prev.filter(id => id !== teamId)
    );
  };

  const toggleIndividual = (memberId: string, checked: boolean) => {
    setSelectedIndividuals(prev =>
      checked ? [...prev, memberId] : prev.filter(id => id !== memberId)
    );
  };

  // Filtered teams for Eval 1
  const filteredTeams = useMemo(() => {
    if (!teamSearch.trim()) return TEAMS;
    const q = teamSearch.toLowerCase();
    return TEAMS.filter(t => t.name.toLowerCase().includes(q));
  }, [teamSearch]);

  // Filtered members for Eval 2
  const filteredMembers = useMemo(() => {
    if (!indSearch.trim()) return MEMBERS;
    const q = indSearch.toLowerCase();
    return MEMBERS.filter(m => m.name.toLowerCase().includes(q));
  }, [indSearch]);

  // Summary data
  const summaryTeams = useMemo(() => {
    const selected = TEAMS.filter(t => selectedTeams.includes(t.id));
    if (!summaryTeamSearch.trim()) return selected;
    const q = summaryTeamSearch.toLowerCase();
    return selected.filter(t => t.name.toLowerCase().includes(q));
  }, [selectedTeams, summaryTeamSearch]);

  const summaryIndividuals = useMemo(() => {
    const selected = MEMBERS.filter(m => selectedIndividuals.includes(m.id));
    if (!summaryIndSearch.trim()) return selected;
    const q = summaryIndSearch.toLowerCase();
    return selected.filter(m => m.name.toLowerCase().includes(q));
  }, [selectedIndividuals, summaryIndSearch]);

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="page-main fade-in">
        <div className="section-header">
          <h2 className="section-title">EVALUATION</h2>
        </div>

        {/* Tab Buttons */}
        <div className="eval-tabs">
          {([1, 2, 3] as EvalTab[]).map(tab => (
            <button
              key={tab}
              className={`eval-tab-btn ${activeTab === tab ? 'eval-tab-active' : ''}`}
              onClick={() => switchTab(tab)}
            >
              EVALUATION {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className={`eval-content ${animating ? 'eval-fade-out' : 'eval-fade-in'}`}>

          {/* EVALUATION 1 — Team Selection */}
          {activeTab === 1 && (
            <div>
              <div className="eval-counter-row">
                <div className="eval-counter glass-card">
                  Selected Teams: <span className="counter-num">{selectedTeams.length}</span>
                </div>
                <div className="search-wrap">
                  <Search size={16} className="search-icon" />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search teams..."
                    value={teamSearch}
                    onChange={e => setTeamSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="teams-list">
                {filteredTeams.map(team => (
                  <EvalTeamCard
                    key={team.id}
                    team={team}
                    checked={selectedTeams.includes(team.id)}
                    onToggle={toggleTeam}
                  />
                ))}
              </div>
            </div>
          )}

          {/* EVALUATION 2 — Individual Selection */}
          {activeTab === 2 && (
            <div>
              <div className="eval-counter-row">
                <div className="eval-counter glass-card">
                  Selected Individuals: <span className="counter-num">{selectedIndividuals.length}</span>
                </div>
                <div className="search-wrap">
                  <Search size={16} className="search-icon" />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search members..."
                    value={indSearch}
                    onChange={e => setIndSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="eval-members-grid">
                {filteredMembers.map(member => (
                  <div key={member.id} className="eval-member-card glass-card">
                    <input
                      type="checkbox"
                      className="team-checkbox"
                      checked={selectedIndividuals.includes(member.id)}
                      onChange={e => toggleIndividual(member.id, e.target.checked)}
                    />
                    <div className="ind-avatar-wrap">
                      <span
                        className="status-dot-above"
                        style={{ background: statusDotColor[member.status] }}
                      />
                      <div className="ind-avatar">{member.avatarInitial}</div>
                    </div>
                    <div className="ind-info">
                      <div className="ind-name">{member.name}</div>
                      <div className="ind-id">{member.id}</div>
                      <div className="ind-role">{member.role}</div>
                    </div>
                    <div className="ind-status" style={{ color: statusDotColor[member.status] }}>
                      {member.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EVALUATION 3 — Summary */}
          {activeTab === 3 && (
            <div className="eval-summary-row">
              {/* Card 1: Selected Teams */}
              <div className="eval-summary-card glass-card">
                <h3 className="eval-summary-title">SELECTED TEAMS</h3>
                <div className="eval-summary-count">{selectedTeams.length} teams selected</div>
                <div className="search-wrap" style={{ marginBottom: 16 }}>
                  <Search size={16} className="search-icon" />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search selected teams..."
                    value={summaryTeamSearch}
                    onChange={e => setSummaryTeamSearch(e.target.value)}
                  />
                </div>
                {summaryTeams.length === 0 ? (
                  <div className="empty-state">
                    {selectedTeams.length === 0 ? 'No teams selected yet.' : 'No matching teams.'}
                  </div>
                ) : (
                  <div className="summary-teams-list">
                    {summaryTeams.map(team => (
                      <div key={team.id} className="summary-team-item">
                        <div className="summary-team-name">{team.name}</div>
                        <div className="summary-team-members">
                          {team.members.map(m => (
                            <span key={m.id} className="summary-member-chip">
                              {m.avatarInitial}
                            </span>
                          ))}
                        </div>
                        <div className="summary-team-count">{team.members.length} members</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Card 2: Selected Individuals */}
              <div className="eval-summary-card glass-card">
                <h3 className="eval-summary-title">SELECTED INDIVIDUALS</h3>
                <div className="eval-summary-count">{selectedIndividuals.length} members selected</div>
                <div className="search-wrap" style={{ marginBottom: 16 }}>
                  <Search size={16} className="search-icon" />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search selected members..."
                    value={summaryIndSearch}
                    onChange={e => setSummaryIndSearch(e.target.value)}
                  />
                </div>
                {summaryIndividuals.length === 0 ? (
                  <div className="empty-state">
                    {selectedIndividuals.length === 0 ? 'No individuals selected yet.' : 'No matching members.'}
                  </div>
                ) : (
                  <div className="summary-ind-list">
                    {summaryIndividuals.map(member => (
                      <div key={member.id} className="summary-ind-item">
                        <div className="summary-ind-avatar">{member.avatarInitial}</div>
                        <div className="summary-ind-info">
                          <div className="summary-ind-name">{member.name}</div>
                          <div className="summary-ind-meta">{member.id} · {member.role}</div>
                        </div>
                        <div
                          className="summary-ind-status"
                          style={{ color: statusDotColor[member.status] }}
                        >
                          {member.status}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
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

// ---- Eval Team Card (inline for Eval 1) ----
function EvalTeamCard({ team, checked, onToggle }: {
  team: Team;
  checked: boolean;
  onToggle: (id: string, checked: boolean) => void;
}) {
  const statusDotColor: Record<string, string> = {
    Active: '#00f5d4',
    Offline: '#f5c518',
    'Not Started': '#ff4d6d'
  };

  return (
    <div className={`team-card glass-card ${checked ? 'team-card-selected' : ''}`}>
      <div className="team-checkbox-wrap">
        <input
          type="checkbox"
          className="team-checkbox"
          checked={checked}
          onChange={e => onToggle(team.id, e.target.checked)}
        />
      </div>
      <div className="team-card-inner">
        <div className="team-name-label">{team.name}</div>
        <div className="team-members-row">
          {team.members.map(member => (
            <div key={member.id} className="team-member-col">
              <div className="member-avatar-wrap">
                <span
                  className="status-dot-above"
                  style={{ background: statusDotColor[member.status] }}
                />
                <div className="member-avatar">{member.avatarInitial}</div>
              </div>
              <div className="member-name">{member.name.split(' ')[0]}</div>
              <div className="member-id">{member.id}</div>
              <div className="member-role-tag">{member.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
