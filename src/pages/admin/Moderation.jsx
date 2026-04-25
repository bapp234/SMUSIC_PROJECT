import React from 'react';
import { FiCpu, FiShield, FiToggleRight } from 'react-icons/fi';

export default function Moderation() {
  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div>
        <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">Auto-Moderation Rules</h1>
        <p className="text-sm text-zinc-400 mt-1">Thiết lập các quy tắc tự động lọc nội dung xấu bằng AI và Keyword.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lọc từ khóa cấm */}
        <div className="bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-pink-500/10 text-pink-400 flex items-center justify-center">
                <FiShield className="text-xl" />
              </div>
              <h3 className="text-lg font-bold text-zinc-50">Bộ lọc từ cấm (Blacklist)</h3>
            </div>
            <FiToggleRight className="text-3xl text-pink-500" />
          </div>
          <p className="text-sm text-zinc-400 mb-4">Tự động ẩn bình luận chứa các từ ngữ thô tục, chửi thề.</p>
          <div className="flex flex-wrap gap-2">
            {['fuck', 'shit', 'scam', 'lừa đảo', 'ngu ngốc'].map(word => (
              <span key={word} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm text-zinc-300 flex items-center gap-2">
                {word} <span className="text-zinc-600 hover:text-red-400 cursor-pointer">×</span>
              </span>
            ))}
            <button className="px-3 py-1 bg-transparent border border-dashed border-white/20 rounded-lg text-sm text-zinc-400 hover:text-white transition-colors">
              + Thêm từ
            </button>
          </div>
        </div>

        {/* Chặn Spam AI */}
        <div className="bg-[#18181b] p-6 rounded-2xl border border-white/5 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-violet-500/10 text-violet-400 flex items-center justify-center">
                <FiCpu className="text-xl" />
              </div>
              <h3 className="text-lg font-bold text-zinc-50">Bot Chống Spam</h3>
            </div>
            <FiToggleRight className="text-3xl text-violet-500" />
          </div>
          <p className="text-sm text-zinc-400 mb-4">Tự động phát hiện hành vi spam link, copy-paste nhiều lần.</p>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
              <span className="text-zinc-300">Chặn Link URL bên ngoài</span>
              <span className="text-emerald-400 font-medium">Bật</span>
            </div>
            <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
              <span className="text-zinc-300">Giới hạn thời gian (Slowmode)</span>
              <span className="text-zinc-100 font-medium">5 giây / comment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}