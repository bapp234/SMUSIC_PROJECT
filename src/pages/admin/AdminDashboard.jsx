import React from 'react';
import { useAuth } from '../../context/AuthContext';
import SuperDashboard from './SuperDashboard';
import MusicDashboard from './MusicDashboard';
import CommunityDashboard from './CommunityDashboard';

export default function AdminDashboard() {
  const { role } = useAuth() || {};

  if (role === 'SUPER_ADMIN') return <SuperDashboard />;
  if (role === 'MUSIC_ADMIN') return <MusicDashboard />;
  if (role === 'COMMUNITY_ADMIN') return <CommunityDashboard />;

  return (
    <div className="p-8">
      <div className="text-lg font-semibold text-zinc-50">Unauthorized</div>
      <div className="text-sm text-zinc-400 mt-2">You do not have permission to view this dashboard.</div>
    </div>
  );
}
