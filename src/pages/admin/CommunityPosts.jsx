import React, { useState, useEffect } from 'react';
import { FiSearch, FiMapPin, FiMoreVertical, FiTrash2, FiLock, FiHeart, FiMessageCircle, FiTrendingUp } from 'react-icons/fi';

export default function CommunityPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lấy dữ liệu API
  const fetchAdminPosts = async () => {
    try {
      const response = await fetch('https://localhost:5001/api/posts?page=1&limit=50');
      const data = await response.json();
      setPosts(data.data || []);
    } catch (error) {
      console.error("Lỗi:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminPosts();
  }, []);

  // API Ghim bài
  const handlePinPost = async (id) => {
    const token = localStorage.getItem('token');
    await fetch(`https://localhost:5001/api/posts/${id}/pin`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    fetchAdminPosts(); // Refresh lại danh sách
  };

  // API Xóa bài
  const handleDeletePost = async (id) => {
    if(!window.confirm("Bạn có chắc muốn xóa bài viết này?")) return;
    const token = localStorage.getItem('token');
    await fetch(`https://localhost:5001/api/posts/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    fetchAdminPosts(); // Refresh lại danh sách
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">Community Posts</h1>
          <p className="text-sm text-zinc-400 mt-1">Quản lý bài viết, ghim và kiểm duyệt cộng đồng.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center text-white">Đang tải dữ liệu...</div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-[#18181b] rounded-2xl border border-white/5 shadow-lg p-5 relative overflow-hidden group">
              
              {post.isPinned && (
                <div className="absolute top-0 right-0 bg-pink-500/10 text-pink-400 text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider flex items-center gap-1">
                  <FiMapPin className="w-3 h-3 text-[#f33a84]" /> Pinned
                </div>
              )}

              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold">
                    {post.authorName ? post.authorName.charAt(0) : 'U'}
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-100">{post.authorName || 'Unknown'}</h4>
                    <p className="text-xs text-zinc-500">{new Date(post.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-lg font-bold text-zinc-50 mb-1">{post.title}</h3>
                <p className="text-sm text-zinc-400 line-clamp-2">{post.content}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between pt-4 border-t border-white/5 gap-4">
                <div className="flex items-center gap-6 text-sm text-zinc-400 font-medium">
                  <div className="flex items-center gap-1.5"><FiHeart className="text-lg" /> {post.likeCount}</div>
                  <div className="flex items-center gap-1.5"><FiMessageCircle className="text-lg" /> {post.commentCount}</div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handlePinPost(post.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      post.isPinned ? 'bg-pink-500/10 text-pink-400 border border-pink-500/20' : 'bg-white/5 text-zinc-400 hover:text-zinc-100 hover:bg-white/10'
                    }`}
                  >
                    <FiMapPin /> {post.isPinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button 
                    onClick={() => handleDeletePost(post.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-red-500/10 text-zinc-400 hover:text-red-400 rounded-lg transition-colors text-sm font-medium"
                  >
                    <FiTrash2 /> Xóa bài
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}