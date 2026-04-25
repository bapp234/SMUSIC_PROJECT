import React from 'react';
import { FiList, FiPlus, FiEdit2, FiTrash2, FiHeadphones } from 'react-icons/fi';

export default function Playlists() {
  const playlists = [
    { id: 1, name: 'Top 50 V-Pop', tracks: 50, color: 'from-pink-500 to-rose-500', isPublic: true },
    { id: 2, name: 'Lofi Chill Study', tracks: 124, color: 'from-violet-500 to-fuchsia-500', isPublic: true },
    { id: 3, name: 'Rap Việt Cực Căng', tracks: 32, color: 'from-orange-500 to-red-500', isPublic: false },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">Playlists</h1>
          <p className="text-sm text-zinc-400 mt-1">Quản lý các danh sách phát tuyển chọn của hệ thống.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-zinc-100 text-zinc-900 font-bold rounded-xl hover:bg-white transition-colors shadow-lg shadow-white/10">
          <FiPlus className="text-lg" />
          Tạo Playlist mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {playlists.map((pl) => (
          <div key={pl.id} className="bg-[#18181b] rounded-2xl border border-white/5 overflow-hidden group hover:-translate-y-1 transition-transform shadow-lg">
            {/* Ảnh bìa Playlist giả lập bằng Gradient */}
            <div className={`h-32 bg-gradient-to-br ${pl.color} relative`}>
              <div className="absolute top-3 right-3">
                <span className={`text-xs px-2 py-1 rounded-md font-medium bg-black/40 text-white backdrop-blur-md`}>
                  {pl.isPublic ? 'Public' : 'Private'}
                </span>
              </div>
            </div>
            
            <div className="p-5">
              <h3 className="text-lg font-bold text-zinc-50 mb-1">{pl.name}</h3>
              <div className="flex items-center gap-2 text-sm text-zinc-400 mb-4">
                <FiHeadphones /> {pl.tracks} bài hát
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <button className="text-sm font-medium text-pink-400 hover:text-pink-300">Xem chi tiết</button>
                <div className="flex gap-2">
                  <button className="p-2 text-zinc-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors"><FiEdit2 /></button>
                  <button className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"><FiTrash2 /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}