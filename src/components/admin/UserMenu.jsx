import React, { useState } from 'react';
import { FiUser, FiChevronDown, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export default function UserMenu() {
  const { role, loginAs, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setOpen(o => !o)} className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/5 transition group">
        <FiUser className="w-5 h-5 text-[#f33a84] group-hover:text-[#f33a84]/80" />
        <span className="hidden md:inline text-sm">{role || 'Guest'}</span>
        <FiChevronDown className="w-4 h-4 text-[#f33a84] group-hover:text-[#f33a84]/80" />
      </button>

      {open && (
          <div className="absolute right-0 mt-2 w-48 bg-[#18181b] border border-white/10 rounded-md shadow-lg p-2">
          <div className="text-xs text-gray-400 px-2 py-1">Switch Role</div>
          <div className="flex flex-col gap-1 px-2">
            <button onClick={() => { loginAs('SUPER_ADMIN'); setOpen(false); }} className="text-sm px-2 py-1 rounded hover:bg-gray-800/10">Super Admin</button>
            <button onClick={() => { loginAs('MUSIC_ADMIN'); setOpen(false); }} className="text-sm px-2 py-1 rounded hover:bg-gray-800/10">Music Admin</button>
            <button onClick={() => { loginAs('COMMUNITY_ADMIN'); setOpen(false); }} className="text-sm px-2 py-1 rounded hover:bg-gray-800/10">Community Admin</button>
          </div>

          <div className="border-t border-gray-700/20 mt-2 pt-2">
            <button onClick={() => { logout(); setOpen(false); }} className="w-full flex items-center gap-2 text-sm px-2 py-2 rounded hover:bg-gray-800/10">
              <FiLogOut className="w-4 h-4 text-[#f33a84]" /> Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
