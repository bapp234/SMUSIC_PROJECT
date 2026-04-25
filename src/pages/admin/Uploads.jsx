import React, { useState } from 'react';
import { FiPlayCircle, FiSearch, FiMusic, FiTrash2, FiAlertCircle, FiLoader } from 'react-icons/fi';
import { trackApi } from '../../api/trackApi';

export default function Uploads() {
  const [recentUploads, setRecentUploads] = useState([
    { id: 1, title: 'Đêm Nay Nằm Mơ', user: 'User_402', time: 'Vừa tải lên 5 phút trước', size: '4.2 MB' },
    { id: 2, title: 'Rap Về Cơm Tấm', user: 'Boi_Kool', time: 'Vừa tải lên 15 phút trước', size: '3.1 MB' },
    { id: 3, title: 'Chill Cùng Gió', user: 'Lofi_Girl', time: 'Vừa tải lên 30 phút trước', size: '5.5 MB' },
  ]);

  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState('');

  const handleWarnUser = async (id, title) => {
    setLoadingId(id);
    try {
      const reason = 'Vi phạm tiêu chuẩn cộng đồng';
      await trackApi.warnUser(id, reason);
      alert(`Đã cảnh cáo người dùng cho bài "${title}"`);
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Cảnh cáo thất bại. Vui lòng thử lại.';
      setError(errorMsg);
      alert(`Lỗi: ${errorMsg}`);
    } finally {
      setLoadingId(null);
    }
  };

  const handleTakeDown = async (id, title) => {
    const confirmed = window.confirm(`Bạn chắc chắn muốn gỡ bài "${title}" không?`);
    if (!confirmed) return;

    setLoadingId(id);
    try {
      const reason = 'Vi phạm tiêu chuẩn cộng đồng';
      await trackApi.takedownTrack(id, reason);
      
      // Remove from local state
      setRecentUploads(recentUploads.filter(track => track.id !== id));
      alert(`Đã gỡ bài "${title}" thành công`);
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Gỡ bài thất bại. Vui lòng thử lại.';
      setError(errorMsg);
      alert(`Lỗi: ${errorMsg}`);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">Recent Uploads (Audit Feed)</h1>
          <p className="text-sm text-zinc-400 mt-1">Theo dõi và kiểm toán các bài hát vừa được tải lên (đã phát hành).</p>
        </div>
      </div>

      {/* Informational Banner */}
      <div className="p-4 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-3">
        <FiAlertCircle className="text-emerald-400 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-emerald-300">Monitoring recent live tracks</p>
          <p className="text-xs text-zinc-400 mt-1">Bài hát đã được phát hành. Admins có thể gỡ bài hoặc cảnh cáo người dùng nếu vi phạm quy tắc.</p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
          <FiAlertCircle className="text-red-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-red-300">{error}</p>
          </div>
        </div>
      )}

      <div className="bg-[#18181b] rounded-2xl border border-white/5 shadow-lg overflow-hidden p-2">
        <div className="space-y-2">
          {recentUploads.length > 0 ? (
            recentUploads.map((track) => (
              <div key={track.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group">
                <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center relative overflow-hidden shrink-0 cursor-pointer">
                  <FiMusic className="text-zinc-500 group-hover:hidden" />
                  <FiPlayCircle className="text-pink-400 text-2xl hidden group-hover:block absolute" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-bold text-zinc-100 truncate">{track.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1">
                    <span className="text-pink-400 font-medium">@{track.user}</span>
                    <span>•</span>
                    <span>{track.time}</span>
                    <span>•</span>
                    <span>{track.size}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleWarnUser(track.id, track.title)}
                    disabled={loadingId === track.id}
                    className="flex items-center gap-2 px-4 py-2 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 border border-yellow-500/20 rounded-lg transition-colors font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loadingId === track.id ? (
                      <FiLoader className="animate-spin" />
                    ) : (
                      <FiAlertCircle />
                    )}
                    Cảnh Cáo
                  </button>
                  <button 
                    onClick={() => handleTakeDown(track.id, track.title)}
                    disabled={loadingId === track.id}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg transition-colors font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loadingId === track.id ? (
                      <FiLoader className="animate-spin" />
                    ) : (
                      <FiTrash2 />
                    )}
                    Gỡ Bài
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-zinc-400">
              <FiMusic className="mx-auto text-4xl mb-3 opacity-50" />
              <p>Không có bài hát nào cần kiểm toán</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}