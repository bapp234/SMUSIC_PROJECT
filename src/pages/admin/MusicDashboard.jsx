import React from 'react';
import { FiMusic, FiCheck, FiX, FiTrendingUp, FiList } from 'react-icons/fi';

export default function MusicDashboard() {
  const stats = { totalTracks: 24876, pending: 12, playlists: 842 };
  const trending = [
    { id: 1, title: 'Ngàn sao', artist: 'Ca Sĩ Z', plays: '45.2k' },
    { id: 2, title: 'Bản tình ca', artist: 'Ca Sĩ X', plays: '38.9k' },
    { id: 3, title: 'Yêu em', artist: 'Ca Sĩ Y', plays: '31.4k' },
  ];
  const pendingUploads = [
    { id: 201, title: 'Bài mới 1', user: 'User_201' },
    { id: 202, title: 'Bài mới 2', user: 'User_202' },
  ];

  return (
    <div className="space-y-6 pb-10">
      <h1 className="text-3xl font-bold text-zinc-50">Music Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 bg-[#18181b] rounded-2xl border border-white/5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-zinc-400">Total Tracks</div>
            <div className="text-2xl font-bold text-zinc-50">{stats.totalTracks.toLocaleString()}</div>
          </div>
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#f33a84] to-violet-600 flex items-center justify-center">
            <FiMusic className="w-5 h-5 text-white" />
          </div>
        </div>

        <div className="p-5 bg-[#18181b] rounded-2xl border border-white/5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-zinc-400">Pending Approvals</div>
            <div className="text-2xl font-bold text-zinc-50">{stats.pending}</div>
          </div>
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#f33a84] to-violet-600 flex items-center justify-center">
            <FiList className="w-5 h-5 text-white" />
          </div>
        </div>

        <div className="p-5 bg-[#18181b] rounded-2xl border border-white/5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-zinc-400">Total Playlists</div>
            <div className="text-2xl font-bold text-zinc-50">{stats.playlists}</div>
          </div>
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#f33a84] to-violet-600 flex items-center justify-center">
            <FiTrendingUp className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-zinc-50">Top Trending Tracks (This Week)</h3>
            <div className="text-sm text-zinc-400">Updated hourly</div>
          </div>

          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-xs text-zinc-400">
                <th className="p-2">#</th>
                <th className="p-2">Track</th>
                <th className="p-2">Artist</th>
                <th className="p-2">Plays</th>
              </tr>
            </thead>
            <tbody>
              {trending.map((t, i) => (
                <tr key={t.id} className="border-t border-white/5">
                  <td className="p-2 text-zinc-400">{i + 1}</td>
                  <td className="p-2 text-zinc-50 font-medium">{t.title}</td>
                  <td className="p-2 text-zinc-400">{t.artist}</td>
                  <td className="p-2 text-zinc-400">{t.plays}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-zinc-50">Pending Uploads</h3>
            <div className="text-sm text-zinc-400">Moderation actions</div>
          </div>

          <ul className="space-y-3">
            {pendingUploads.map(u => (
              <li key={u.id} className="flex items-center justify-between p-3 bg-[#121212] rounded-xl">
                <div>
                  <div className="text-sm text-zinc-50 font-medium">{u.title}</div>
                  <div className="text-xs text-zinc-400">{u.user}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 bg-emerald-500 text-black rounded-md font-medium hover:brightness-95">Approve</button>
                  <button className="px-3 py-1.5 bg-transparent border border-white/10 text-zinc-300 rounded-md hover:bg-white/5">Reject</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
