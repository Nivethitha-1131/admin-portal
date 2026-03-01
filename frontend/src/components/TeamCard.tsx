// ============================================================
// TEAM CARD COMPONENT
// Horizontal glassmorphism card with 4 member columns and
// a Git button column. Supports git state toggling and
// optional checkbox for evaluation mode.
// ============================================================

import React from 'react';
import { GitBranch } from 'lucide-react';
import type { Team } from '../data/members';

type GitState = 'default' | 'clicked' | 'using';

interface TeamCardProps {
  team: Team;
  gitState: GitState;
  onGitToggle: (teamId: string) => void;
  onTeamClick: (team: Team) => void;
  showCheckbox?: boolean;
  checked?: boolean;
  onCheckChange?: (teamId: string, checked: boolean) => void;
}

const statusDotColor: Record<string, string> = {
  Active: '#00f5d4',
  Offline: '#f5c518',
  'Not Started': '#ff4d6d'
};

const gitStateStyles: Record<GitState, React.CSSProperties> = {
  default: { background: 'rgba(180,180,180,0.15)', color: '#aaa', borderColor: 'rgba(180,180,180,0.3)' },
  clicked: { background: 'rgba(0,245,212,0.15)', color: '#00f5d4', borderColor: '#00f5d4', boxShadow: '0 0 12px rgba(0,245,212,0.4)' },
  using: { background: 'rgba(0,220,100,0.15)', color: '#00dc64', borderColor: '#00dc64', boxShadow: '0 0 12px rgba(0,220,100,0.4)' }
};

const gitStateLabels: Record<GitState, string> = {
  default: 'GIT',
  clicked: 'GIT ✓',
  using: 'USING GIT'
};

export default function TeamCard({
  team, gitState, onGitToggle, onTeamClick,
  showCheckbox, checked, onCheckChange
}: TeamCardProps) {
  return (
    <div className="team-card glass-card">
      {showCheckbox && (
        <div className="team-checkbox-wrap">
          <input
            type="checkbox"
            className="team-checkbox"
            checked={checked}
            onChange={e => onCheckChange?.(team.id, e.target.checked)}
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
      <div
        className="team-card-inner"
        onClick={() => onTeamClick(team)}
        style={{ cursor: 'pointer' }}
      >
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
          {/* Git Button Column */}
          <div className="team-git-col" onClick={e => e.stopPropagation()}>
            <button
              className="git-btn"
              style={gitStateStyles[gitState]}
              onClick={() => onGitToggle(team.id)}
              title="Toggle Git Status"
            >
              <GitBranch size={16} />
              <span>{gitStateLabels[gitState]}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
