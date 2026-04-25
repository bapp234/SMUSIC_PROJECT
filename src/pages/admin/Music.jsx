import React, { useState } from 'react';
import { 
  FiSearch, FiFilter, FiPlus, FiPlayCircle, 
  FiEdit2, FiTrash2, FiMusic, FiMoreVertical 
} from 'react-icons/fi';
import AdminUploadModal from '../../components/admin/AdminUploadModal';
import { trackApi } from '../../api/trackApi';

export default function MusicCatalog() {
  // Mock data để Bắp test giao diện (Read)
  const [songs, setSongs] = useState([
    { id: 1, title: 'Ngàn Sao', artist: 'Alice', genre: 'Pop', date: '2026-04-10', status: 'Approved' },
    { id: 2, title: 'Bản Tình Ca', artist: 'Bob', genre: 'Ballad', date: '2026-04-12', status: 'Approved' },
    { id: 3, title: 'Gió Cuốn Đi', artist: 'Cathy', genre: 'Indie', date: '2026-04-14', status: 'Pending' },
    { id: 4, title: 'Đêm Nay', artist: 'Dan', genre: 'R&B', date: '2026-04-14', status: 'Rejected' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Các hàm giả lập xử lý
  const handlePlay = (title) => alert(`Đang phát: ${title}`);
  const handleEdit = (id) => alert(`Mở Modal Edit cho ID: ${id}`);
  const handleDelete = (id) => alert(`Xác nhận xóa ID: ${id}`);
  
  const handleUploadSuccess = async () => {
    console.log('Bài hát được tải lên thành công!');
    try {
      // Refetch genres or tracks list from API if needed
      // For now, add a new entry with current timestamp
      const newTrack = {
        id: Math.max(...songs.map(s => s.id), 0) + 1,
        title: 'Bài hát mới',
        artist: 'Admin Upload',
        genre: 'System',
        date: new Date().toISOString().split('T')[0],
        status: 'Approved'
      };
      setSongs([newTrack, ...songs]);
    } catch (error) {
      console.error('Error refetching tracks:', error);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      
      {/* ================= HEADER & NÚT THÊM MỚI (CREATE) ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">Music Catalog</h1>
          <p className="text-sm text-zinc-400 mt-1">Quản lý toàn bộ bài hát trên hệ thống SMusic.</p>
        </div>
        <button 
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-pink-500 to-violet-500 text-white font-medium rounded-xl hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all transform hover:-translate-y-0.5"
        >
          <FiPlus className="text-lg" />
          Thêm Bài Hát
        </button>
      </div>

      {/* ================= TOOLBAR: TÌM KIẾM (SEARCH) & LỌC (FILTER) ================= */}
      <div className="flex flex-col sm:flex-row gap-4 bg-[#18181b] p-4 rounded-2xl border border-white/5 shadow-sm">
        {/* Search Bar */}
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Tìm kiếm theo tên bài hát, nghệ sĩ..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#09090b] text-zinc-100 placeholder-zinc-500 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all text-sm"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          <div className="relative">
            <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <select className="appearance-none bg-[#09090b] text-zinc-300 border border-white/10 rounded-xl py-2.5 pl-10 pr-8 focus:outline-none focus:border-pink-500 transition-all text-sm cursor-pointer">
              <option value="all">Tất cả thể loại</option>
              <option value="pop">Pop</option>
              <option value="ballad">Ballad</option>
              <option value="indie">Indie</option>
            </select>
          </div>
          <select className="bg-[#09090b] text-zinc-300 border border-white/10 rounded-xl py-2.5 px-4 focus:outline-none focus:border-pink-500 transition-all text-sm cursor-pointer">
            <option value="all">Mọi trạng thái</option>
            <option value="approved">Đã duyệt</option>
            <option value="pending">Chờ duyệt</option>
          </select>
        </div>
      </div>

      {/* ================= DATA TABLE: DANH SÁCH BÀI HÁT ================= */}
      <div className="bg-[#18181b] rounded-2xl border border-white/5 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/5 text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                <th className="p-4 pl-6 font-medium">Bài hát & Nghệ sĩ</th>
                <th className="p-4 font-medium">Thể loại</th>
                <th className="p-4 font-medium">Ngày tải lên</th>
                <th className="p-4 font-medium">Trạng thái</th>
                <th className="p-4 pr-6 text-right font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {songs.map((song) => (
                <tr key={song.id} className="hover:bg-white/5 transition-colors group">
                  
                  {/* Cột 1: Thông tin + Nút Play */}
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-4">
                      {/* Avatar/Cover bài hát kèm nút Play khi hover */}
                      <div 
                        onClick={() => handlePlay(song.title)}
                        className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center relative overflow-hidden shrink-0 cursor-pointer"
                      >
                        <FiMusic className="text-zinc-500 group-hover:hidden" />
                        <FiPlayCircle className="text-pink-400 text-2xl hidden group-hover:block absolute" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-zinc-100">{song.title}</div>
                        <div className="text-xs text-zinc-500">{song.artist}</div>
                      </div>
                    </div>
                  </td>

                  {/* Cột 2: Thể loại */}
                  <td className="p-4 text-sm text-zinc-300">{song.genre}</td>

                  {/* Cột 3: Ngày tháng */}
                  <td className="p-4 text-sm text-zinc-400">{song.date}</td>

                  {/* Cột 4: Trạng thái (Status Badges) */}
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                      song.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      song.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                      'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}>
                      {song.status}
                    </span>
                  </td>

                  {/* Cột 5: Actions (Update, Delete) */}
                  <td className="p-4 pr-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(song.id)}
                        className="p-2 text-zinc-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors"
                        title="Chỉnh sửa"
                      >
                        <FiEdit2 className="text-base" />
                      </button>
                      <button 
                        onClick={() => handleDelete(song.id)}
                        className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                        title="Xóa"
                      >
                        <FiTrash2 className="text-base" />
                      </button>
                      <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                        <FiMoreVertical className="text-base" />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination (Phân trang giả) */}
        <div className="p-4 border-t border-white/5 flex items-center justify-between text-sm text-zinc-400">
          <div>Hiển thị 1 đến 4 trong số 24 bài hát</div>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded-md hover:bg-white/10 hover:text-white transition-colors">Trước</button>
            <button className="px-3 py-1 rounded-md bg-white/10 text-white">1</button>
            <button className="px-3 py-1 rounded-md hover:bg-white/10 hover:text-white transition-colors">2</button>
            <button className="px-3 py-1 rounded-md hover:bg-white/10 hover:text-white transition-colors">Sau</button>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <AdminUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onSuccess={handleUploadSuccess}
      />

    </div>
  );
}