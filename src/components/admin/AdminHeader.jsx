import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-dark/95 border-b border-gray-700/20 z-40 flex items-center px-4">
      <div className="flex items-center gap-4">
        <Link to="/admin" className="text-xl font-bold">Admin</Link>
        <nav className="hidden md:flex gap-3 text-sm text-gray-300">
          <Link to="/admin/dashboard" className="hover:text-white">Dashboard</Link>
          <Link to="/admin/users" className="hover:text-white">Users</Link>
        </nav>
      </div>
    </header>
  );
}
