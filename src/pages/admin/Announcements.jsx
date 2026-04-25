import React from 'react';
import { FiVolume2, FiSend } from 'react-icons/fi';

export default function Announcements() {
  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div>
        <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">Announcements</h1>
        <p className="text-sm text-zinc-400 mt-1">Gửi thông báo đẩy (Push Notifications) đến toàn bộ người dùng.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form soạn thông báo */}
        <div className="lg:col-span-2 bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-lg">
          <h2 className="text-lg font-bold text-zinc-50 mb-4 flex items-center gap-2">
            <FiVolume2 className="text-[#f33a84]" /> Soạn thông báo mới
          </h2>
          <form className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">Tiêu đề</label>
              <input type="text" placeholder="VD: Bảo trì hệ thống đêm nay..." className="w-full bg-[#09090b] text-white border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:border-pink-500" />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">Nội dung</label>
              <textarea rows="4" placeholder="Nhập nội dung thông báo..." className="w-full bg-[#09090b] text-white border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:border-pink-500"></textarea>
            </div>
            <div className="flex justify-end pt-2">
              <button type="button" className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-pink-500 to-violet-500 text-white font-medium rounded-xl hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all">
                <FiSend /> Gửi Thông Báo
              </button>
            </div>
          </form>
        </div>

        {/* Lịch sử */}
        <div className="bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-lg">
          <h2 className="text-lg font-bold text-zinc-50 mb-4">Lịch sử gửi</h2>
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-sm font-bold text-zinc-100">Cập nhật phiên bản v2.1</div>
              <div className="text-xs text-zinc-500 mt-1">Đã gửi tới: Tất cả người dùng • 2 ngày trước</div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-sm font-bold text-zinc-100">Sự kiện: Summer Music Festival</div>
              <div className="text-xs text-zinc-500 mt-1">Đã gửi tới: Free Member • 1 tuần trước</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}