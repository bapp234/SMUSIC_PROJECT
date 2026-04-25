import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiTrash2, FiEdit3, FiHeart, FiPlus, FiPlayCircle, FiUploadCloud, FiClock } from 'react-icons/fi';
import { useLoginRequired } from '../../hooks/useLoginRequired';
import { useAudio } from '../../context/AudioContext'; 
import { getGuestHistory } from '../../utils/guestHistoryService';
import { libraryApi } from '../../api/libraryApi';
import { trackApi } from '../../api/trackApi'; 

export default function MyLibrary() {
  const navigate = useNavigate();
  const { user, LoginModal } = useLoginRequired();
  const { playTrack, listeningHistory } = useAudio(); 

  const [activeTab, setActiveTab] = useState(localStorage.getItem('lib_active_tab') || 'recently-played');
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({ liked: [], playlists: [], uploads: [] });
  const [guestHistory, setGuestHistory] = useState([]);

  const [playlistModal, setPlaylistModal] = useState({
    isOpen: false, type: 'create', playlistId: null, inputValue: '',
  });

  useEffect(() => {
    localStorage.setItem('lib_active_tab', activeTab);
  }, [activeTab]);
 useEffect(() => {
  if (activeTab === 'recently-played') return;

    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      try {
        let res;
        console.log(`[DEBUG] Calling API for tab:`, activeTab);
        
        // PHẦN CẦN ĐIỀN:
        if (activeTab === 'liked') {
          res = await libraryApi.getLikedSongs();
        } else if (activeTab === 'playlists') {
          res = await libraryApi.getPersonalPlaylists();
        } else if (activeTab === 'uploads') {
          // Gọi hàm lấy nhạc cá nhân từ trackApi
          res = await trackApi.getUserUploads(); 
        }
        
        console.log(`[DEBUG] Response received:`, res);

        if (isMounted && res) {
          // Bóc tách dữ liệu linh hoạt (Backend trả về { data: [...] })
          const extractedData = res?.data?.data || res?.data || res || [];
          setData(prev => ({
            ...prev,
            [activeTab]: Array.isArray(extractedData) ? extractedData : []
          }));
        }
      } catch (error) {
        console.error(`[DEBUG] API Error in tab ${activeTab}:`, error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();
    return () => { isMounted = false; };
  }, [activeTab, user?.id]);
  // --- HÀM XỬ LÝ PLAYLIST ---
  const handlePlaylistSubmit = async () => {
    const { type, playlistId, inputValue } = playlistModal;
    const name = inputValue.trim();
    if (!name) return;

    try {
      if (type === 'create') {
        const res = await libraryApi.createPersonalPlaylist(name);
        const newItem = res?.data?.data || res?.data || res;
        if (newItem && newItem.id) {
            setData(prev => ({ ...prev, playlists: [newItem, ...prev.playlists] }));
        }
      } else if (type === 'rename') {
        await libraryApi.renamePersonalPlaylist(playlistId, name);
        setData(prev => ({
          ...prev,
          playlists: prev.playlists.map((p) => (p.id === playlistId ? { ...p, title: name } : p))
        }));
      }
      setPlaylistModal({ ...playlistModal, isOpen: false });
    } catch (error) {
      alert("Operation failed, please try again!");
    }
  };

  const deletePersonalPlaylist = async (id) => {
    if (!window.confirm("Are you sure you want to delete this playlist?")) return;
    try {
      await libraryApi.deletePersonalPlaylist(id);
      setData(prev => ({ ...prev, playlists: prev.playlists.filter((p) => p.id !== id) }));
    } catch (error) {
      console.error(error);
    }
  };

  const currentHistoryData = user ? listeningHistory : guestHistory;

  // --- UI COMPONENTS ---
  const renderRecentlyPlayed = () => (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center gap-2 mb-6 text-zinc-400">
        <FiClock size={20} className="text-pink-500" />
        <h2 className="text-lg font-semibold text-white">Recently Played</h2>
      </div>
      {currentHistoryData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-zinc-500 bg-white/5 rounded-2xl border border-white/5">
          <FiPlayCircle size={48} className="mb-4 opacity-20" />
          <p>You haven't played any tracks recently.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {currentHistoryData.map((track) => (
            <div key={track?.TrackId || track?.id} onClick={() => playTrack(track)} className="group bg-[#18181b] p-3 rounded-xl hover:bg-white/10 transition-all cursor-pointer border border-white/5 hover:border-pink-500/30">
              <div className="relative aspect-square rounded-lg mb-3 overflow-hidden shadow-lg">
                <img src={track.coverUrl || '/default-track.png'} alt="cover" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="font-bold text-sm text-zinc-100 truncate">{track.title}</h3>
              <p className="text-xs text-zinc-500 truncate mt-1">{track.artistName || track.artist || 'Unknown'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderPlaylists = () => (
    <div className="animate-in fade-in duration-500">
      <h2 className="text-lg font-semibold text-white mb-6">Your Playlists</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        <div onClick={() => setPlaylistModal({ isOpen: true, type: 'create', playlistId: null, inputValue: '' })} className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 p-6 text-center cursor-pointer hover:bg-white/5 hover:border-pink-500 transition-all group aspect-square">
          <div className="w-14 h-14 rounded-full mb-3 flex items-center justify-center bg-white/5 group-hover:bg-pink-500/20 group-hover:text-pink-400 transition-colors"><FiPlus size={28} /></div>
          <div className="text-sm font-bold text-zinc-300 group-hover:text-pink-400">Create Playlist</div>
        </div>

        {data.playlists.map((p) => (
          <div key={p.id} className="group relative bg-[#18181b] border border-white/5 rounded-2xl p-4 hover:bg-white/10 transition-all flex flex-col justify-between aspect-square hover:shadow-xl hover:shadow-pink-500/10">
            <div>
              <div className="w-full aspect-square rounded-xl mb-3 bg-gradient-to-br from-zinc-800 to-black flex items-center justify-center shadow-inner relative overflow-hidden">
                <span className="text-4xl opacity-10 font-black tracking-widest rotate-[-15deg] group-hover:scale-110 transition-transform">PLAY</span>
              </div>
              <div className="font-bold text-zinc-100 truncate text-base">{p.title}</div>
              <div className="text-xs text-zinc-500 mt-1 font-medium">{p.trackCount || 0} tracks</div>
            </div>
            <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
              <button onClick={(e) => { e.stopPropagation(); setPlaylistModal({ isOpen: true, type: 'rename', playlistId: p.id, inputValue: p.title }); }} className="text-white hover:text-pink-400 p-2.5 rounded-full bg-black/80 hover:scale-110 transition-transform shadow-xl backdrop-blur-md"><FiEdit3 size={14} /></button>
              <button onClick={(e) => { e.stopPropagation(); deletePersonalPlaylist(p.id); }} className="text-white hover:text-red-400 p-2.5 rounded-full bg-black/80 hover:scale-110 transition-transform shadow-xl backdrop-blur-md"><FiTrash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // TAB MY UPLOADS
  const renderUploads = () => (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <FiUploadCloud size={20} className="text-blue-400" />
          <h2 className="text-lg font-semibold text-white">My Uploads</h2>
        </div>
        <button 
          onClick={() => navigate('/upload')} // Nút trỏ về trang Upload riêng của bạn
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-full shadow-lg transition-colors flex items-center gap-2"
        >
          <FiPlus size={16} /> Upload Music
        </button>
      </div>
{data.uploads.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-2xl border border-white/5 border-dashed">
          <FiUploadCloud size={60} className="text-zinc-600 mb-4" />
          <p className="text-zinc-400 font-medium">You haven't uploaded any tracks yet.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {data.uploads.map((t, idx) => (
            // FIX LỖI KEY: Thêm idx làm fallback để không bao giờ bị undefined
            <li key={t.trackId || t.id || idx} className="flex items-center gap-4 p-3 rounded-xl bg-[#18181b] hover:bg-white/10 transition-all group border border-white/5 hover:border-blue-500/20">
              <div className="w-8 text-sm font-bold text-zinc-600 text-center">{idx + 1}</div>
              
              {/* Bấm vào Cover hoặc Title để phát nhạc */}
              <div className="relative w-12 h-12 rounded-md overflow-hidden cursor-pointer shrink-0" onClick={() => playTrack(t)}>
                <img src={t.coverUrl || '/default-track.png'} alt="cover" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <FiPlayCircle size={20} className="text-white" />
                </div>
              </div>

              <div className="flex-1 min-w-0 cursor-pointer" onClick={() => playTrack(t)}>
                <div className="font-bold text-zinc-100 truncate text-[15px] group-hover:text-blue-400 transition-colors">{t.title}</div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-zinc-400">Uploaded: {new Date(t.uploadDate).toLocaleDateString()}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${t.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-green-500/20 text-green-500'}`}>
                    {t.status}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <div className="p-4 sm:p-8 bg-[#0a0a0a] min-h-[calc(100vh-8rem)] text-white relative font-sans">
      {LoginModal}

      {/* FORM MODAL PLAYLIST */}
      {playlistModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#18181b] rounded-3xl border border-white/10 shadow-2xl w-full max-w-sm p-8">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 mb-6">
              {playlistModal.type === 'create' ? 'Create Playlist' : 'Rename Playlist'}
            </h3>
            <input autoFocus type="text" placeholder="Enter playlist name..." value={playlistModal.inputValue} onChange={(e) => setPlaylistModal({ ...playlistModal, inputValue: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && handlePlaylistSubmit()} className="w-full bg-[#09090b] border border-white/10 rounded-xl p-4 text-white focus:border-pink-500 outline-none mb-8 shadow-inner"/>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setPlaylistModal({ ...playlistModal, isOpen: false })} className="px-5 py-2.5 rounded-full text-sm font-medium hover:bg-white/10">Cancel</button>
              <button onClick={handlePlaylistSubmit} disabled={!playlistModal.inputValue.trim()} className="px-6 py-2.5 rounded-full text-sm font-bold bg-pink-600 hover:bg-pink-500 text-white">Save</button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold tracking-tight mb-8 text-white">Your Library</h1>

        {/* CÁC THẺ TAB */}
        <div className="mb-8">
          <nav className="flex gap-3 overflow-x-auto pb-4">
            {[
              { id: 'recently-played', label: 'Recently Played' },
              // NẾU CẦN TAB LIKED THÌ BẬT LẠI DÒNG NÀY:
              // { id: 'liked', label: 'Liked Songs' },
              { id: 'playlists', label: 'My Playlists' },
              { id: 'uploads', label: 'My Uploads' } // TAB MỚI
            ].map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`whitespace-nowrap px-6 py-2.5 text-sm font-bold rounded-full transition-all ${activeTab === tab.id ? 'bg-zinc-100 text-black shadow-lg scale-105' : 'bg-[#18181b] text-zinc-400 hover:text-white border border-white/5'}`}>{tab.label}</button>
            ))}
          </nav>
        </div>

        <div className="bg-[#121212] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl min-h-[400px]">
          {loading ? (
            <div className="flex justify-center items-center h-40"><div className="animate-spin w-10 h-10 border-4 border-pink-500 border-t-transparent rounded-full" /></div>
          ) : (
            <>
              {activeTab === 'recently-played' && renderRecentlyPlayed()}
              {activeTab === 'playlists' && renderPlaylists()}
              {activeTab === 'uploads' && renderUploads()}
            </>
          )}
        </div>
      </div>
    </div>
  );
}