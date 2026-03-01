// ============================================================
// MEMBER DETAIL MODAL
// Shows full details for all members in a team when a team
// card is clicked. Uses Radix Dialog.
// ============================================================

import React from 'react';
import { X } from 'lucide-react';
import type { Team } from '../data/members';

interface MemberModalProps {
  team: Team | null;
  onClose: () => void;
}

const statusColors: Record<string, string> = {
  Active: '#00f5d4',
  Offline: '#f5c518',
  'Not Started': '#ff4d6d'
};

export default function MemberModal({ team, onClose }: MemberModalProps) {
  if (!team) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{team.name}</h2>
          <button className="modal-close" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="modal-body">
          {team.members.map(member => (
            <div key={member.id} className="modal-member-card">
              <div className="modal-avatar">{member.avatarInitial}</div>
              <div className="modal-member-info">
                <div className="modal-member-name">{member.name}</div>
                <div className="modal-member-grid">
                  <span className="modal-label">ID</span>
                  <span className="modal-value">{member.id}</span>
                  <span className="modal-label">Role</span>
                  <span className="modal-value role-badge">{member.role}</span>
                  <span className="modal-label">Status</span>
                  <span className="modal-value" style={{ color: statusColors[member.status] }}>
                    ● {member.status}
                  </span>
                  <span className="modal-label">Email</span>
                  <span className="modal-value">{member.email}</span>
                  <span className="modal-label">Joined</span>
                  <span className="modal-value">{member.joinedDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
