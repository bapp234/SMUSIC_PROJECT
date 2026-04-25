import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import communityIcon from '../../assets/icon/community.svg';
import myplaylistIcon from '../../assets/icon/myplaylist.svg';
import mylibraryIcon from '../../assets/icon/mylibrary.svg';
import topsongIcon from '../../assets/icon/topsong.svg';
import dashboardIcon from '../../assets/icon/dashboard.svg';

const navItems = [
  { key: 'top', label: 'Top Songs', href: '/top', icon: topsongIcon },
  { key: 'library', label: 'My Library', href: '/library', icon: mylibraryIcon },
  { key: 'playlists', label: 'My Playlists', href: '/playlists', icon: myplaylistIcon },
  { key: 'dashboard', label: 'Your World of Music', href: '/dashboard', icon: dashboardIcon },
  { key: 'community', label: 'Community', href: '/community', icon: communityIcon },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside 
      className={`hidden md:flex flex-col bg-[#0f0f0f]/95 border-r border-gray-700/50 h-full overflow-y-auto transition-all duration-500 ease-in-out ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className={`p-4 flex items-center border-b border-gray-700/30 transition-all duration-500 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        {!isCollapsed && <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">MENU</span>}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-3 -mx-1 rounded-md text-pink-400 hover:text-pink-300 transition-colors flex-shrink-0"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      <nav className="flex flex-col gap-3 px-2 py-4">
        {navItems.map((item, idx) => (
          <NavLink
            key={item.key}
            to={item.href}
            className={({ isActive }) => `flex items-center py-4 px-3 rounded-lg transition-colors ${
              isCollapsed ? 'justify-center' : 'gap-4'
            } ${isActive 
              ? 'bg-pink-600/30 text-pink-300 border border-pink-500/30' 
              : 'text-gray-300 hover:bg-gray-800/40 hover:text-pink-400'
            }`}
            title={isCollapsed ? item.label : ""}
          >
            <span className="w-7 h-7 flex items-center justify-center shrink-0">
                <img src={item.icon} alt={item.label} className="w-6 h-6 object-contain" />
            </span>
            {!isCollapsed && (
              <span className="text-base font-medium whitespace-nowrap">
                {item.label}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}