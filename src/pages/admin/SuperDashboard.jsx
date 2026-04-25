import React from 'react';
import { FiBarChart2, FiUsers, FiMusic, FiPlayCircle, FiMoreVertical } from 'react-icons/fi';

export default function SuperDashboard() {
  const overview = { songs: 3482, artists: 721, plays: '1.2M' };
  const activeUsers = { count: '12,450', change: '+15%' };
  const recent = [
    { id: 1, user: 'Alice', action: 'uploaded "Ngàn sao"', time: '2h ago' },
    { id: 2, user: 'Bob', action: 'liked "Bản tình ca"', time: '4h ago' },
    { id: 3, user: 'Cathy', action: 'created playlist "Chill"', time: '1d ago' },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <h1 className="text-3xl font-bold mb-6 text-zinc-50 tracking-tight">Dashboard</h1>

      {/* ================= HÀNG 1: 3 THẺ TỔNG QUAN ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Overview */}
        <div className="p-6 bg-[#18181b] rounded-2xl border border-white/5 shadow-lg hover:-translate-y-1 transition-transform">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-zinc-400 font-medium">Overview</div>
              <div className="mt-2 text-3xl font-bold text-zinc-50">{overview.songs.toLocaleString()}</div>
              <div className="mt-4 flex gap-4 text-sm text-zinc-400">
                <div>Artists: <span className="text-zinc-50 font-medium ml-1">{overview.artists}</span></div>
                <div>Plays: <span className="text-zinc-50 font-medium ml-1">{overview.plays}</span></div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f33a84] to-violet-600 flex items-center justify-center shadow-lg shadow-pink-500/20">
                <FiBarChart2 className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Active Users */}
        <div className="p-6 bg-[#18181b] rounded-2xl border border-white/5 shadow-lg hover:-translate-y-1 transition-transform">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-zinc-400 font-medium">Active Users</div>
              <div className="mt-2 text-3xl font-bold text-zinc-50">{activeUsers.count}</div>
              <div className="mt-4 flex gap-4 text-sm text-zinc-400">
                <div className="flex items-center gap-1">
                  <span className="text-emerald-400 font-bold">▲ {activeUsers.change}</span>
                  <span>this week</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f33a84] to-violet-600 flex items-center justify-center shadow-lg shadow-pink-500/20">
                <FiUsers className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Recent Activity */}
        <div className="p-6 bg-[#18181b] rounded-2xl border border-white/5 shadow-lg">
          <div className="text-xs text-zinc-400 font-medium mb-4">Recent Activity</div>
          <ul className="space-y-4">
            {recent.map(r => (
              <li key={r.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/5 flex items-center justify-center text-sm font-bold text-pink-400 group-hover:bg-white/5 transition-colors">
                    {r.user.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-zinc-100">{r.user}</div>
                    <div className="text-xs text-zinc-500">{r.action}</div>
                  </div>
                </div>
                <div className="text-xs text-zinc-500">{r.time}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ================= HÀNG 2: BIỂU ĐỒ & DANH SÁCH ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        
        {/* Khối Trái: Biểu đồ lượt stream giả lập */}
        <div className="lg:col-span-2 bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-lg">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-zinc-50">Lượt nghe hệ thống</h3>
              <p className="text-xs text-zinc-400 mt-1">Dữ liệu 7 ngày gần nhất</p>
            </div>
            <button className="text-sm text-[#f33a84] hover:text-pink-300 font-medium">Chi tiết</button>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-3 pt-4">
            {[40, 65, 45, 80, 55, 90, 75].map((height, index) => (
              <div key={index} className="w-full flex flex-col items-center gap-2 group cursor-pointer">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-800 text-xs px-2 py-1 rounded text-white mb-1 shadow-lg pointer-events-none">
                  {height * 120}
                </div>
                <div 
                  className="w-full bg-gradient-to-t from-[#f33a84]/20 to-violet-500/80 rounded-t-lg transition-all duration-300 group-hover:from-[#f33a84] group-hover:to-violet-400"
                  style={{ height: `${height}%` }}
                ></div>
                <span className="text-xs font-medium text-zinc-500">T{index + 2}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Khối Phải: Nhạc mới cần duyệt */}
        <div className="bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-lg flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-zinc-50">Chờ duyệt</h3>
            <button className="text-zinc-400 hover:text-white"><FiMoreVertical /></button>
          </div>

          <div className="space-y-3 flex-1">
            {['Gió Cuốn', 'Mùa Thu Xưa', 'Rap Game'].map((song, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center relative overflow-hidden shrink-0">
                  <FiMusic className="text-zinc-500 group-hover:hidden" />
                  <FiPlayCircle className="text-[#f33a84] text-xl hidden group-hover:block absolute" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-zinc-100 truncate">{song}</h4>
                  <p className="text-xs text-zinc-500 truncate">User_{102 + i}</p>
                </div>
                <button className="text-xs px-3 py-1.5 bg-zinc-800 hover:bg-[#f33a84] text-white rounded-md transition-colors font-medium">
                  Duyệt
                </button>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-4 py-2.5 text-sm text-zinc-400 hover:text-white border border-dashed border-white/10 hover:border-white/20 rounded-xl transition-colors font-medium">
            Xem tất cả hàng đợi
          </button>
        </div>

      </div>
    </div>
  );
}
