// ============================================================
// TEAMS PAGE
// Toggle between Teams/Individual views, search, analytics
// charts (donut + bar via recharts), team cards with Git
// button states, member detail modal.
// ============================================================

import React, { useState, useMemo } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import Navbar from '../components/Navbar';
import TeamCard from '../components/TeamCard';
import MemberModal from '../components/MemberModal';
import { TEAMS, MEMBERS, getStatusCounts } from '../data/members';
import type { Team } from '../data/members';

type GitState = 'default' | 'clicked' | 'using';
type ViewMode = 'teams' | 'individual';

const GIT_CYCLE: GitState[] = ['default', 'clicked', 'using'];

export default function TeamsPage() {
  const navigate = useNavigate();
  const username = sessionStorage.getItem('username');

  React.useEffect(() => {
    if (!username) navigate({ to: '/login' });
  }, [username, navigate]);

  const [viewMode, setViewMode] = useState<ViewMode>('teams');
  const [search, setSearch] = useState('');
  const [gitStates, setGitStates] = useState<Record<string, GitState>>({});
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  const counts = getStatusCounts();

  // Donut chart data
  const donutData = [
    { name: 'Active', value: counts.active, color: '#00f5d4' },
    { name: 'Offline', value: counts.offline, color: '#f5c518' },
    { name: 'Not Started', value: counts.notStarted, color: '#ff4d6d' }
  ];

  // Bar chart: git clicks per team
  const gitBarData = useMemo(() => {
    return TEAMS.map(team => ({
      name: team.name.split(' ')[0],
      git: gitStates[team.id] === 'clicked' || gitStates[team.id] === 'using' ? 1 : 0
    }));
  }, [gitStates]);

  const gitClickedCount = Object.values(gitStates).filter(s => s !== 'default').length;

  const handleGitToggle = (teamId: string) => {
    setGitStates(prev => {
      const current = prev[teamId] || 'default';
      const nextIdx = (GIT_CYCLE.indexOf(current) + 1) % GIT_CYCLE.length;
      return { ...prev, [teamId]: GIT_CYCLE[nextIdx] };
    });
  };

  // Filtered teams
  const filteredTeams = useMemo(() => {
    if (!search.trim()) return TEAMS;
    const q = search.toLowerCase();
    return TEAMS.filter(t => t.name.toLowerCase().includes(q));
  }, [search]);

  // Filtered members (individual view)
  const filteredMembers = useMemo(() => {
    if (!search.trim()) return MEMBERS;
    const q = search.toLowerCase();
    return MEMBERS.filter(m => m.name.toLowerCase().includes(q));
  }, [search]);

  // Group filtered members by team
  const membersByTeam = useMemo(() => {
    return TEAMS.map(team => ({
      team,
      members: team.members.filter(m => filteredMembers.some(fm => fm.id === m.id))
    })).filter(g => g.members.length > 0);
  }, [filteredMembers]);

  const statusDotColor: Record<string, string> = {
    Active: '#00f5d4',
    Offline: '#f5c518',
    'Not Started': '#ff4d6d'
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="page-main fade-in">
        <div className="section-header">
          <h2 className="section-title">TEAMS</h2>
        </div>

        {/* Toggle + Search */}
        <div className="teams-controls">
          <div className="view-toggle">
            <button
              className={`toggle-btn ${viewMode === 'teams' ? 'toggle-active' : ''}`}
              onClick={() => { setViewMode('teams'); setSearch(''); }}
            >
              TEAMS
            </button>
            <button
              className={`toggle-btn ${viewMode === 'individual' ? 'toggle-active' : ''}`}
              onClick={() => { setViewMode('individual'); setSearch(''); }}
            >
              INDIVIDUAL
            </button>
          </div>
          <div className="search-wrap">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder={viewMode === 'teams' ? 'Search teams...' : 'Search members...'}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Analytics Charts */}
        <div className="charts-row">
          <div className="chart-card glass-card">
            <h3 className="chart-title">STATUS DISTRIBUTION</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {donutData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'rgba(11,19,43,0.95)', border: '1px solid #00f5d4', borderRadius: 8, color: '#eaeaea' }}
                />
                <Legend
                  formatter={(value) => <span style={{ color: '#eaeaea', fontSize: 12 }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card glass-card">
            <h3 className="chart-title">GIT ACTIVITY ({gitClickedCount} teams)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={gitBarData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,245,212,0.1)" />
                <XAxis dataKey="name" tick={{ fill: '#aaa', fontSize: 10 }} />
                <YAxis tick={{ fill: '#aaa', fontSize: 10 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: 'rgba(11,19,43,0.95)', border: '1px solid #00f5d4', borderRadius: 8, color: '#eaeaea' }}
                />
                <Bar dataKey="git" fill="#00f5d4" radius={[4, 4, 0, 0]} name="Git Active" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Teams View */}
        {viewMode === 'teams' && (
          <div className="teams-list">
            {filteredTeams.length === 0 && (
              <div className="empty-state">No teams found matching "{search}"</div>
            )}
            {filteredTeams.map(team => (
              <TeamCard
                key={team.id}
                team={team}
                gitState={gitStates[team.id] || 'default'}
                onGitToggle={handleGitToggle}
                onTeamClick={setSelectedTeam}
              />
            ))}
          </div>
        )}

        {/* Individual View */}
        {viewMode === 'individual' && (
          <div className="individual-list">
            {membersByTeam.length === 0 && (
              <div className="empty-state">No members found matching "{search}"</div>
            )}
            {membersByTeam.map(({ team, members }) => (
              <div key={team.id} className="individual-group">
                <div className="individual-group-header">{team.name}</div>
                <div className="individual-members">
                  {members.map(member => (
                    <div key={member.id} className="individual-member-card glass-card">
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
            ))}
          </div>
        )}
      </main>

      {/* Member Modal */}
      {selectedTeam && (
        <MemberModal team={selectedTeam} onClose={() => setSelectedTeam(null)} />
      )}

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
