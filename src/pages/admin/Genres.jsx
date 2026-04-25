import React from 'react';
import { FiTag, FiPlus, FiMoreVertical, FiMusic } from 'react-icons/fi';

export default function Genres() {
  const genres = [
    { id: 1, name: 'Pop', count: 1245 },
    { id: 2, name: 'Ballad', count: 856 },
    { id: 3, name: 'Hip-Hop / Rap', count: 432 },
    { id: 4, name: 'EDM', count: 320 },
    { id: 5, name: 'Indie', count: 215 },
    { id: 6, name: 'Lofi', count: 540 },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">Genres & Categories</h1>
          <p className="text-sm text-zinc-400 mt-1">Quản lý các thể loại nhạc trên SMusic.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-pink-500 to-violet-500 text-white font-medium rounded-xl hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all">
          <FiPlus className="text-lg" />
          Thêm Thể Loại
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {genres.map((genre) => (
          <div key={genre.id} className="bg-[#18181b] p-5 rounded-2xl border border-white/5 shadow-sm hover:bg-white/5 transition-colors group cursor-pointer relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <FiMusic className="text-8xl text-pink-500" />
            </div>
            
            <div className="flex justify-between items-start mb-2 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center text-pink-400">
                <FiTag className="text-lg" />
              </div>
              <button className="text-zinc-500 hover:text-white p-1"><FiMoreVertical /></button>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-zinc-100">{genre.name}</h3>
              <p className="text-sm text-zinc-500 mt-1">{genre.count} bài hát</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}