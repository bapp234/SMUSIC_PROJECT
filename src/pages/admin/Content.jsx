import React, { useState } from 'react';
import { 
  FiHardDrive, FiUploadCloud, FiSearch, FiFilter, 
  FiMoreVertical, FiFile, FiClock, FiCheckCircle, FiArchive 
} from 'react-icons/fi';

export default function ContentManager() {
  const [activeTab, setActiveTab] = useState('all');

  // Dữ liệu giả lập các gói nội dung (Tệp âm thanh, Album, Podcast)
  const [contents] = useState([
    { id: 'C-101', title: 'Summer Vibes 2026', type: 'Official Album', size: '145 MB', author: 'SMusic Team', date: '2026-05-01', status: 'Scheduled' },
    { id: 'C-102', title: 'Lofi Chill #42', type: 'Playlist Cover', size: '2.4 MB', author: 'Design Team', date: '2026-04-14', status: 'Published' },
    { id: 'C-103', title: 'Talkshow: Âm nhạc & AI', type: 'Podcast', size: '85 MB', author: 'Admin', date: '2026-04-12', status: 'Published' },
    { id: 'C-104', title: 'Tết 2025 Backgrounds', type: 'Asset Bundle', size: '320 MB', author: 'Marketing', date: '2025-01-10', status: 'Archived' },
  ]);

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      
      {/* ================= HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">Content & Assets</h1>
          <p className="text-sm text-zinc-400 mt-1">Quản lý tệp đa phương tiện, dung lượng lưu trữ và lịch phát hành.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-pink-500 to-violet-500 text-white font-medium rounded-xl hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all transform hover:-translate-y-0.5">
          <FiUploadCloud className="text-lg" />
          Tải Tệp Mới Lên
        </button>
      </div>

      {/* ================= STORAGE METRICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-lg flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-pink-500/10 flex items-center justify-center shrink-0">
            <FiHardDrive className="text-2xl text-pink-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-zinc-400 font-medium">Dung lượng Server</p>
            <div className="text-2xl font-bold text-zinc-50 mb-1">845.2 GB <span className="text-sm font-normal text-zinc-500">/ 1 TB</span></div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-pink-500 w-[84%]"></div>
            </div>
          </div>
        </div>

        <div className="bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-lg flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-violet-500/10 flex items-center justify-center shrink-0">
            <FiFile className="text-2xl text-violet-500" />
          </div>
          <div>
            <p className="text-sm text-zinc-400 font-medium">Tổng số Tệp</p>
            <h3 className="text-2xl font-bold text-zinc-50">14,204</h3>
            <p className="text-xs text-emerald-400 mt-1">+124 tệp tuần này</p>
          </div>
        </div>

        <div className="bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-lg flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-yellow-500/10 flex items-center justify-center shrink-0">
            <FiClock className="text-2xl text-yellow-500" />
          </div>
          <div>
            <p className="text-sm text-zinc-400 font-medium">Chờ xuất bản (Scheduled)</p>
            <h3 className="text-2xl font-bold text-zinc-50">12</h3>
            <p className="text-xs text-zinc-500 mt-1">Sẽ tự động public theo lịch</p>
          </div>
        </div>
      </div>

      {/* ================= TABS & BẢNG NỘI DUNG ================= */}
      <div className="bg-[#18181b] rounded-2xl border border-white/5 shadow-lg overflow-hidden flex flex-col">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex space-x-1 bg-black/20 p-1 rounded-xl">
            {['all', 'published', 'scheduled', 'archived'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 text-sm font-medium rounded-lg capitalize transition-colors ${
                  activeTab === tab ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input type="text" placeholder="Tìm tệp..." className="bg-[#09090b] text-zinc-100 border border-white/10 rounded-xl py-2 pl-9 pr-4 focus:outline-none focus:border-pink-500 text-sm w-48" />
            </div>
            <button className="p-2 border border-white/10 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
              <FiFilter />
            </button>
          </div>
        </div>

        {/* Content Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 text-xs uppercase tracking-wider text-zinc-500 font-semibold border-b border-white/5">
                <th className="p-4 pl-6">ID Tệp</th>
                <th className="p-4">Tên nội dung</th>
                <th className="p-4">Phân loại</th>
                <th className="p-4">Kích thước</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4 pr-6 text-right">Tùy chọn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {contents.map((item) => (
                <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-4 pl-6 font-mono text-xs text-zinc-500">{item.id}</td>
                  <td className="p-4">
                    <div className="font-bold text-zinc-100">{item.title}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">Tạo bởi: {item.author}</div>
                  </td>
                  <td className="p-4 text-zinc-300">{item.type}</td>
                  <td className="p-4 text-zinc-400">{item.size}</td>
                  <td className="p-4">
                    {item.status === 'Published' && <span className="flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full w-fit text-xs font-medium"><FiCheckCircle /> Đã phát hành</span>}
                    {item.status === 'Scheduled' && <span className="flex items-center gap-1.5 text-yellow-500 bg-yellow-500/10 px-2.5 py-1 rounded-full w-fit text-xs font-medium"><FiClock /> {item.date}</span>}
                    {item.status === 'Archived' && <span className="flex items-center gap-1.5 text-zinc-400 bg-white/5 px-2.5 py-1 rounded-full w-fit text-xs font-medium"><FiArchive /> Lưu trữ</span>}
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <button className="text-zinc-500 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors">
                      <FiMoreVertical />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}