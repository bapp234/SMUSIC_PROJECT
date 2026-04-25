import React from 'react';
import { FiShield, FiFilter, FiMoreVertical } from 'react-icons/fi';

export default function Reports() {
  const reports = [
    { id: 'RP-102', reporter: 'Bob', reported: 'User_402', reason: 'Ảnh đại diện phản cảm', status: 'Pending', date: '2026-04-14' },
    { id: 'RP-103', reporter: 'Cathy', reported: 'Hater_01', reason: 'Quấy rối qua tin nhắn', status: 'Pending', date: '2026-04-13' },
    { id: 'RP-100', reporter: 'System', reported: 'Spam_Bot', reason: 'Tạo hàng loạt playlist rác', status: 'Resolved', date: '2026-04-10' },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">User Reports</h1>
          <p className="text-sm text-zinc-400 mt-1">Quản lý các đơn khiếu nại và báo cáo từ cộng đồng.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-[#18181b] border border-white/10 text-white font-medium rounded-xl hover:bg-white/5 transition-all">
          <FiFilter /> Lọc báo cáo
        </button>
      </div>

      <div className="bg-[#18181b] rounded-2xl border border-white/5 shadow-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-white/5 text-xs uppercase tracking-wider text-zinc-400 font-semibold">
              <th className="p-4 pl-6">Mã RP</th>
              <th className="p-4">Người Báo Cáo</th>
              <th className="p-4">Bị Báo Cáo</th>
              <th className="p-4">Lý Do</th>
              <th className="p-4">Trạng Thái</th>
              <th className="p-4 pr-6 text-right">Thao Tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm">
            {reports.map((rp) => (
              <tr key={rp.id} className="hover:bg-white/5 transition-colors">
                <td className="p-4 pl-6 font-medium text-pink-400">{rp.id}</td>
                <td className="p-4 text-zinc-300">@{rp.reporter}</td>
                <td className="p-4 font-bold text-zinc-100">@{rp.reported}</td>
                <td className="p-4 text-zinc-400 max-w-xs truncate">{rp.reason}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                    rp.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  }`}>
                    {rp.status}
                  </span>
                </td>
                <td className="p-4 pr-6 text-right">
                  <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors font-medium">Review</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}