import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../../shared/ui/Header';
import Sidebar from '../../shared/ui/Sidebar';
import MusicPlayer from '../music-player/MusicPlayer';
import PageBackground from '../../shared/ui/PageBackground';

export default function MainLayout() {
  const location = useLocation();
  const showSidebar = location.pathname !== '/upload';
  return (
    <div className="relative h-screen w-screen text-white bg-black overflow-hidden flex flex-col">
      <PageBackground />
      <Header />

      <div className="flex-1 flex relative z-20 overflow-hidden">
        {showSidebar && <Sidebar />}

        <main className="flex-1 overflow-auto no-scrollbar">
          <div className={showSidebar ? 'p-6' : 'p-0'}>
            <Outlet />
          </div>
        </main>
      </div>

      <MusicPlayer />
    </div>
  );
}
