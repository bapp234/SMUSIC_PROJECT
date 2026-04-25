import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/logo_main.png';
import { FiHome, FiUsers, FiSettings, FiMusic, FiUpload, FiList, FiFolder, FiMessageSquare, FiMessageCircle, FiAlertCircle, FiBell } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const MENU = [
  { id: 'dashboard', title: 'Dashboard', icon: FiHome, path: 'dashboard', roles: ['SUPER_ADMIN','MUSIC_ADMIN','COMMUNITY_ADMIN'] },
  { id: 'users', title: 'User Management', icon: FiUsers, path: 'users', roles: ['SUPER_ADMIN'] },
  { id: 'settings', title: 'System Settings', icon: FiSettings, path: 'settings', roles: ['SUPER_ADMIN'] },

  // Music admin
  { id: 'music', title: 'Music Catalog', icon: FiMusic, path: 'music', roles: ['SUPER_ADMIN','MUSIC_ADMIN'] },
  { id: 'uploads', title: 'User Uploads', icon: FiUpload, path: 'uploads', roles: ['SUPER_ADMIN','MUSIC_ADMIN'] },
  { id: 'genres', title: 'Genres / Categories', icon: FiList, path: 'genres', roles: ['SUPER_ADMIN','MUSIC_ADMIN'] },
  { id: 'playlists', title: 'Playlists', icon: FiFolder, path: 'playlists', roles: ['SUPER_ADMIN','MUSIC_ADMIN'] },

  // Community admin
  { id: 'community', title: 'Community Posts', icon: FiMessageSquare, path: 'community-posts', roles: ['SUPER_ADMIN','COMMUNITY_ADMIN'] },
  { id: 'comments', title: 'Comments Moderation', icon: FiMessageCircle, path: 'comments', roles: ['SUPER_ADMIN','COMMUNITY_ADMIN'] },
  { id: 'reports', title: 'User Reports', icon: FiAlertCircle, path: 'reports', roles: ['SUPER_ADMIN','COMMUNITY_ADMIN'] },
  { id: 'announcements', title: 'Announcements', icon: FiBell, path: 'announcements', roles: ['SUPER_ADMIN','COMMUNITY_ADMIN'] },
];

export default function Sidebar({ onNavigate }) {
  const { role } = useAuth();

  const items = MENU.filter(item => item.roles.includes(role));

  return (
    <div className="h-full bg-[#18181b] text-sm text-zinc-200 border-r border-white/10 flex flex-col">
      <div className="px-4 py-5 border-b border-white/10">
        <div><img src={logo} alt="Logo" /></div>
        <div className="text-xs text-zinc-400 mt-1">Control Panel</div>
      </div>

      <nav className="p-3 flex-1 overflow-auto space-y-2">
        {items.map(item => (
          <NavLink
            to={`/admin/${item.path}`}
            key={item.id}
            onClick={() => onNavigate && onNavigate()}
            className={({ isActive }) => `relative group flex items-center gap-3 px-3 py-2 transition-colors ${isActive ? 'bg-white/10 text-zinc-50 rounded-xl' : 'text-zinc-300 hover:bg-white/5 rounded-lg'}`}
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 rounded-r-full bg-[#f33a84]" />}
                <item.icon className={`w-5 h-5 text-[#f33a84] transition-colors group-hover:text-[#f33a84]/80`} />
                <span className="truncate">{item.title}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-white/10">
        <div className="text-xs text-zinc-400">Quick Links</div>
        <a href="/" className="mt-2 block text-sm text-zinc-300 hover:text-zinc-50">View Public Site</a>
      </div>
    </div>
  );
}
