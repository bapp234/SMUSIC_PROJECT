import React, { useState } from 'react';
import { 
  FiSearch, FiFilter, FiUserPlus, FiShield, 
  FiMoreVertical, FiEdit2, FiLock, FiCheckCircle, FiUserX
} from 'react-icons/fi';

export default function Users() {
  const [users] = useState([
    { id: 'U-001', name: 'Ngô Hoàng Sang', email: 'sang.ngo@smusic.com', role: 'SUPER_ADMIN', status: 'Active', joinDate: '2024-01-01' },
    { id: 'U-002', name: 'Alice Music', email: 'alice.m@smusic.com', role: 'MUSIC_ADMIN', status: 'Active', joinDate: '2025-06-15' },
    { id: 'U-003', name: 'Mod_Z', email: 'mod.z@smusic.com', role: 'COMMUNITY_ADMIN', status: 'Active', joinDate: '2025-08-20' },
    { id: 'U-004', name: 'Hater_01', email: 'spam@gmail.com', role: 'MEMBER', status: 'Banned', joinDate: '2026-04-10' },
    { id: 'U-005', name: 'Chill_Guy', email: 'chill@yahoo.com', role: 'MEMBER', status: 'Active', joinDate: '2026-04-12' },
  ]);

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      
      {/* ================= HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">User Management</h1>
          <p className="text-sm text-zinc-400 mt-1">Quản lý tài khoản, phân quyền (RBAC) và trạng thái hoạt động.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-pink-500 to-violet-500 text-white font-medium rounded-xl hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all">
          <FiUserPlus className="text-lg" />
          Thêm Quản Trị Viên
        </button>
      </div>

      {/* ================= THỐNG KÊ NHANH ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#18181b] p-4 rounded-2xl border border-white/5 shadow-sm">
          <div className="text-xs text-zinc-500 font-medium mb-1">Tổng User</div>
          <div className="text-2xl font-bold text-zinc-50">12,450</div>
        </div>
        <div className="bg-[#18181b] p-4 rounded-2xl border border-white/5 shadow-sm">
          <div className="text-xs text-emerald-500 font-medium mb-1">Đang hoạt động</div>
          <div className="text-2xl font-bold text-zinc-50">11,200</div>
        </div>
        <div className="bg-[#18181b] p-4 rounded-2xl border border-white/5 shadow-sm">
          <div className="text-xs text-pink-500 font-medium mb-1">Quản trị viên (Admins)</div>
          <div className="text-2xl font-bold text-zinc-50">14</div>
        </div>
        <div className="bg-[#18181b] p-4 rounded-2xl border border-white/5 shadow-sm">
          <div className="text-xs text-red-500 font-medium mb-1">Đã khóa (Banned)</div>
          <div className="text-2xl font-bold text-zinc-50">342</div>
        </div>
      </div>

      {/* ================= BẢNG DANH SÁCH USER ================= */}
      <div className="bg-[#18181b] rounded-2xl border border-white/5 shadow-lg overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 border-b border-white/5 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input type="text" placeholder="Tìm tên, email, ID..." className="w-full bg-[#09090b] text-zinc-100 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 focus:outline-none focus:border-pink-500 text-sm" />
          </div>
          <select className="bg-[#09090b] text-zinc-300 border border-white/10 rounded-xl py-2.5 px-4 focus:outline-none focus:border-pink-500 text-sm">
            <option>Tất cả Roles</option>
            <option>Super Admin</option>
            <option>Music Admin</option>
            <option>Member</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 text-xs uppercase tracking-wider text-zinc-500 font-semibold border-b border-white/5">
                <th className="p-4 pl-6">Người Dùng</th>
                <th className="p-4">Vai Trò (Role)</th>
                <th className="p-4">Trạng Thái</th>
                <th className="p-4">Ngày Tham Gia</th>
                <th className="p-4 pr-6 text-right">Tùy Chọn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center text-zinc-300 font-bold border border-white/5">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-zinc-100">{user.name}</div>
                        <div className="text-xs text-zinc-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    {/* Badge phân quyền */}
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      user.role === 'SUPER_ADMIN' ? 'bg-pink-500/10 text-pink-400 border-pink-500/20' :
                      user.role === 'MUSIC_ADMIN' ? 'bg-violet-500/10 text-violet-400 border-violet-500/20' :
                      user.role === 'COMMUNITY_ADMIN' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                      'bg-white/5 text-zinc-400 border-white/10'
                    }`}>
                      {user.role !== 'MEMBER' && <FiShield />}
                      {user.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="p-4">
                    {user.status === 'Active' ? (
                      <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium"><FiCheckCircle /> Hoạt động</span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-red-400 text-xs font-medium"><FiUserX /> Đã khóa</span>
                    )}
                  </td>
                  <td className="p-4 text-zinc-400">{user.joinDate}</td>
                  <td className="p-4 pr-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-zinc-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors" title="Chỉnh sửa phân quyền"><FiEdit2 /></button>
                      <button className="p-2 text-zinc-400 hover:text-yellow-500 hover:bg-yellow-500/10 rounded-lg transition-colors" title="Đổi mật khẩu"><FiLock /></button>
                      <button className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors" title="Khóa tài khoản"><FiUserX /></button>
                    </div>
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