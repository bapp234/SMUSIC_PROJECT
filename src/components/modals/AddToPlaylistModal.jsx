import React, { useState, useEffect } from 'react';
import { FiX, FiPlus, FiMusic } from 'react-icons/fi';
import { libraryApi } from '../../api/libraryApi';

export default function AddToPlaylistModal({ isOpen, onClose, trackId }) {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingTo, setAddingTo] = useState(null); // Trạng thái loading khi đang bấm thêm

  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;
    const fetchPlaylists = async () => {
      setLoading(true);
      try {
        const res = await libraryApi.getPersonalPlaylists();
        const extractedData = res?.data?.data || res?.data || res || [];
        if (isMounted) setPlaylists(Array.isArray(extractedData) ? extractedData : []);
      } catch (error) {
        console.error("Error fetching playlists:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchPlaylists();
    return () => { isMounted = false; };
  }, [isOpen]);

  const handleAddToPlaylist = async (playlistId) => {
    if (!trackId) return;
    setAddingTo(playlistId);
    try {
      await libraryApi.addTrackToPlaylist(playlistId, trackId);
      alert("Added to playlist successfully!"); // Bạn có thể thay bằng thư viện Toast (như react-toastify) cho đẹp
      onClose(); // Đóng modal sau khi thêm xong
    } catch (error) {
      console.error(error);
      alert("Failed to add track.");
    } finally {
      setAddingTo(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#18181b] rounded-3xl border border-white/10 shadow-2xl w-full max-w-sm p-6 relative">
        <button 
          onClick={onClose} 
          className="absolute top-5 right-5 text-zinc-400 hover:text-white transition-colors"
        >
          <FiX size={24} />
        </button>

        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <FiPlus className="text-pink-500" /> Add to Playlist
        </h3>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full" />
          </div>
        ) : playlists.length === 0 ? (
          <div className="text-center py-10 text-zinc-500">
            <p>You don't have any playlists yet.</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
            {playlists.map(p => (
              <div 
                key={p.id}
                onClick={() => !addingTo && handleAddToPlaylist(p.id)}
                className={`flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition-colors cursor-pointer border border-transparent hover:border-white/5 ${addingTo === p.id ? 'opacity-50 pointer-events-none' : ''}`}
              >
                <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  {p.coverUrl ? (
                    <img src={p.coverUrl} alt="cover" className="w-full h-full object-cover rounded-lg" />
                  ) : (
                    <FiMusic size={20} className="text-zinc-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-zinc-100 truncate text-sm">{p.title}</div>
                  <div className="text-xs text-zinc-500">{p.trackCount || 0} tracks</div>
                </div>
                {addingTo === p.id && (
                  <div className="w-4 h-4 border-2 border-pink-500 border-t-transparent rounded-full animate-spin" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}