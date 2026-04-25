import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../context/AuthContext';
import BulkUploadRow from '../../bulk-upload/ui/BulkUploadRow';
import { trackApi } from '../../../../api/trackApi';
import { genreApi } from '../../../../api/genreApi';
import { albumApi } from '../../../../api/albumApi';
import { FiUploadCloud, FiArrowLeft, FiMusic, FiX, FiFileText } from 'react-icons/fi';

const formatBytes = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export default function UploadDashboard() {
  const navigate = useNavigate();
  const { role } = useAuth();
  const fileInputRef = useRef(null);
  const audioRef = useRef(null);
  
  const [uploadQueue, setUploadQueue] = useState([]);
  const [genreOptions, setGenreOptions] = useState([]);
  const [albumOptions, setAlbumOptions] = useState([]);
  const [activeTrackId, setActiveTrackId] = useState(null);

  const [usedStorage] = useState(1.8 * 1024 * 1024 * 1024); 
  const isAdmin = ['ADMIN'].includes(role);
  const maxStorage = isAdmin ? Infinity : (role === 'VIP' ? 5 : 2) * 1024 * 1024 * 1024;
  const storagePercent = isAdmin ? 0 : (usedStorage / maxStorage) * 100;

 useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [genres, albumsResponse] = await Promise.all([
          genreApi.getAll(),
          albumApi.getAlbums({ page: 1, limit: 100 })
        ]);
        
        setGenreOptions(genres.map(g => ({ value: g.genreId, label: g.name })));
        const albumList = albumsResponse.data || [];
        setAlbumOptions(albumList.map(a => ({ value: a.albumId, label: a.title })));
        
      } catch (error) { 
        console.error("Lỗi fetch metadata:", error); 
      }
    };
    fetchInitialData();
  }, []);

  const handleFiles = (files) => {
    if (!files) return;
let newFiles = Array.from(files).filter(f => f.type.startsWith('audio/'));
    if (!isAdmin && role !== 'VIP' && (uploadQueue.length + newFiles.length > 5)) {
      alert('Standard accounts can only upload up to 5 tracks.');
    newFiles = newFiles.slice(0, 5 - uploadQueue.length); 
   }

    const newItems = newFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      title: file.name.replace(/\.[^/.]+$/, ""),
      mainArtist: '', featArtist: '',
      genreId: genreOptions[0]?.value || 1,
      albumId: null,
      releaseDate: new Date().toISOString().split('T')[0],
      status: 'pending', progress: 0
    }));
    setUploadQueue(prev => [...prev, ...newItems]);
  };

  const togglePlayTrack = (track) => {
    if (activeTrackId === track.id) {
      audioRef.current.pause();
      setActiveTrackId(null);
    } else {
      if (audioRef.current.src) URL.revokeObjectURL(audioRef.current.src); 
      const objectUrl = URL.createObjectURL(track.file);
      audioRef.current.src = objectUrl;
      audioRef.current.play();
      setActiveTrackId(track.id);
    }
  };
// UploadDashboard.jsx
const handleStartUpload = async () => {
  if (uploadQueue.length === 0) return;

  for (const item of uploadQueue) {
    // 1. Cập nhật trạng thái UI
    setUploadQueue(q => q.map(i => i.id === item.id ? { ...i, status: 'uploading' } : i));

    try {
      const formData = new FormData();
      formData.append('Title', item.title);
      formData.append('AudioFile', item.file); // Tên phải khớp chính xác với C# SongUpload DTO
      if (item.cover) formData.append('CoverImage', item.cover);
      formData.append('ArtistName', item.mainArtist || 'Unknown');
      formData.append('GenreId', item.genreId);
      formData.append('IsSystemTrack', isAdmin);

      await trackApi.uploadTrack(formData, (progress) => {
        setUploadQueue(prev => prev.map(i => i.id === item.id ? { ...i, progress } : i));
      });

      setUploadQueue(prev => prev.map(i => i.id === item.id ? { ...i, status: 'success' } : i));
    } catch (error) {
      setUploadQueue(prev => prev.map(i => i.id === item.id ? { ...i, status: 'error' } : i));
    }
  }
};

  return (
    <div className="w-full h-full flex flex-col pb-28">
      <audio ref={audioRef} onEnded={() => setActiveTrackId(null)} className="hidden" />

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6 relative h-10 text-white">
        <button onClick={() => navigate('/')} className="flex items-center opacity-50 hover:opacity-100 transition-opacity absolute left-0">
          <FiArrowLeft className="mr-2" /> Back to Home
        </button>
        <h1 className="text-xl font-bold absolute left-1/2 -translate-x-1/2 uppercase tracking-widest">Upload Center</h1>
      </div>

      {/* STORAGE PANEL */}
      {!isAdmin && (
        <div className="w-full bg-[#121212] rounded-xl border border-white/10 p-5 mb-6 shadow-lg">
          <div className="flex justify-between text-sm mb-3 font-semibold">
            <span className="text-white/70 tracking-tight font-medium">Storage Capacity</span>
            <span className="text-white font-semibold">{formatBytes(usedStorage)} / {formatBytes(maxStorage)}</span>
          </div>
          <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
            <div className="h-full bg-pink-600 transition-all duration-500 shadow-[0_0_10px_rgba(219,39,119,0.5)]" style={{ width: `${storagePercent}%` }}></div>
          </div>
        </div>
      )}

      {/* DROPZONE / FILE LIST */}
      <div 
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
        onClick={() => !activeTrackId && fileInputRef.current.click()} 
        className={`w-full relative cursor-pointer rounded-xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center text-center bg-[#1a1a1a] hover:bg-[#222] ${uploadQueue.length === 0 ? 'min-h-[300px] border-white/10' : 'min-h-[220px] border-white/20 mb-6'}`}
      >
        <input ref={fileInputRef} type="file" multiple onChange={(e) => handleFiles(e.target.files)} className="hidden" />
        
        {activeTrackId ? (
          <div className="w-full max-w-md bg-black/60 border border-pink-500/30 rounded-lg p-4 flex items-center justify-between z-10 backdrop-blur-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center animate-pulse shadow-[0_0_10px_rgba(219,39,119,0.5)]"><FiMusic className="text-white" /></div>
              <div className="text-left overflow-hidden">
                <p className="text-[10px] text-pink-400 font-bold uppercase tracking-widest">Now Testing</p>
                <p className="text-sm text-white font-semibold truncate">{uploadQueue.find(t => t.id === activeTrackId)?.title}</p>
              </div>
            </div>
            <button onClick={() => { audioRef.current.pause(); setActiveTrackId(null); }} className="text-white/40 hover:text-red-500 transition-colors p-2"><FiX size={20} /></button>
          </div>
        ) : uploadQueue.length > 0 ? (
          <div className="w-full max-w-2xl flex flex-col p-6 space-y-3">
             <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-white/40 uppercase font-bold tracking-tighter">Selected Files ({uploadQueue.length})</span>
             </div>
             <div className="max-h-[140px] overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-white/10 text-left">
                {uploadQueue.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3 bg-white/5 border border-white/5 p-2 rounded-lg group hover:bg-white/[0.08]">
                    <FiFileText className="text-white/20 group-hover:text-pink-500 transition-colors" />
                    <span className="flex-1 text-xs text-white/80 truncate font-medium">{item.file.name}</span>
                    <button onClick={(e) => {e.stopPropagation(); setUploadQueue(q => q.filter(i => i.id !== item.id))}} className="opacity-0 group-hover:opacity-100 p-1 text-white/20 hover:text-red-500"><FiX size={14} /></button>
                  </div>
                ))}
             </div>
          </div>
        ) : (
          <div className="pointer-events-none">
            <FiUploadCloud className="text-4xl text-pink-500 mb-4 mx-auto" />
            <h2 className="text-xl font-bold text-white tracking-tight">Drag or Click to browse</h2>
            <p className="text-white/40 text-xs mt-2 font-medium italic">MP3, WAV, FLAC support</p>
          </div>
        )}
      </div>

      {/* DATA GRID */}
      {uploadQueue.length > 0 && (
        <div className="w-full bg-[#121212] rounded-xl border border-white/10 shadow-2xl mt-2 overflow-visible relative">
          
          {/* HEADER CỦA BẢNG */}
          <div className="grid grid-cols-[50px_2fr_1.5fr_1.5fr_1.5fr_1fr_40px] gap-4 p-4 border-b border-white/10 bg-[#181818] text-[10px] font-bold text-white/40 uppercase items-center tracking-widest rounded-t-xl">
            <div className="text-center">Cover</div>
            <div>Title</div>
            <div>Artists</div>
            <div>Genre</div>
            <div>Album</div>
            <div>Date</div>
            <div className="text-center">Del</div>
          </div>
          
          {/* KHỐI CUỘN: CHỨA CẢ DANH SÁCH VÀ FOOTER */}
          <div className="max-h-[500px] overflow-y-auto bg-white/[0.01] scrollbar-thin scrollbar-thumb-white/10 rounded-b-xl relative">
            
            {/* DANH SÁCH BÀI HÁT */}
            <div className="flex flex-col">
                {uploadQueue.map(item => (
                <BulkUploadRow 
                    key={item.id} item={item} 
                    updateRowData={(id, f, v) => setUploadQueue(q => q.map(i => i.id === id ? {...i, [f]: v} : i))} 
                    removeRow={(id) => setUploadQueue(q => q.filter(i => i.id !== id))} 
                    genreOptions={genreOptions} albumOptions={albumOptions} 
                    onPlay={togglePlayTrack} isPlayingActive={activeTrackId === item.id} 
                />
                ))}
            </div>

            {/* FOOTER: ĐÃ ĐƯỢC ĐƯA VÀO TRONG ĐỂ KHÔNG CHE COMBOBOX */}
            <div className="p-5 border-t border-white/10 bg-[#181818] flex justify-between items-center relative z-0">
                <span className="text-sm text-white/50 font-medium tracking-tight italic">
                Total: <strong className="text-white text-lg ml-1 font-bold">{uploadQueue.length}</strong> tracks
                </span>
                <button onClick={handleStartUpload} className="px-10 py-2.5 bg-pink-600 hover:bg-pink-500 text-white rounded-lg font-bold shadow-[0_0_15px_rgba(219,39,119,0.3)] active:scale-95 transition-all">
                Upload
                </button>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}
