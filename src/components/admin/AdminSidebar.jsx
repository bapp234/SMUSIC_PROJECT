import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminSidebar() {
  return (
    <aside className="w-56 pt-16 bg-dark/90 border-r border-white/5 h-screen sticky top-16">
      <div className="p-4">
        <ul className="space-y-2 text-sm">
          <li>
            <Link to="/admin/dashboard" className="block px-3 py-2 rounded hover:bg-white/5">Overview</Link>
          </li>
          <li>
            <Link to="/admin/users" className="block px-3 py-2 rounded hover:bg-white/5">Users</Link>
          </li>
          <li>
            <Link to="/admin/content" className="block px-3 py-2 rounded hover:bg-white/5">Music & Content</Link>
          </li>
          <li>
            <Link to="/admin/moderation" className="block px-3 py-2 rounded hover:bg-white/5">Moderation</Link>
          </li>
          <li>
            <Link to="/admin/settings" className="block px-3 py-2 rounded hover:bg-white/5">Settings</Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}
