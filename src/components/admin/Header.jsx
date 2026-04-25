import React from 'react';
import { FiMenu } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';
import UserMenu from './UserMenu';

export default function Header({ onToggleMobile }) {
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);
  // e.g. ['admin','dashboard'] -> show Dashboard
  const title = parts[1] ? parts[1].replace(/-/g, ' ') : 'Dashboard';

  const label = title.charAt(0).toUpperCase() + title.slice(1);

  return (
    <header className="flex items-center justify-between h-16 px-4 backdrop-blur-md bg-[#09090b]/80 border-b border-white/10 sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <button onClick={onToggleMobile} className="md:hidden p-2 rounded-lg hover:bg-white/5 transition group">
          <FiMenu className="w-5 h-5 text-[#f33a84] group-hover:text-[#f33a84]/80" />
        </button>
        <div className="text-lg font-semibold tracking-tight text-zinc-50">{label}</div>
      </div>

      <div className="flex items-center gap-4">
        <UserMenu />
      </div>
    </header>
  );
}
