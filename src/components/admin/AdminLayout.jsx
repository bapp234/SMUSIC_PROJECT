import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#09090b] text-white">
      {/* Desktop sidebar */}
      <aside className="hidden md:block w-64 flex-shrink-0">
        <Sidebar />
      </aside>

      {/* Mobile sidebar overlay */}
      <div className={`fixed inset-0 z-50 md:hidden ${mobileOpen ? '' : 'pointer-events-none'}`}>
        {mobileOpen && <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />}
        <div className={`absolute left-0 top-0 h-full w-64 bg-[#18181b] shadow-2xl transform ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform`}> 
          <Sidebar onNavigate={() => setMobileOpen(false)} />
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <Header onToggleMobile={() => setMobileOpen(v => !v)} />
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

