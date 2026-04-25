import React from 'react';
import { FiTrash2, FiPlay, FiPause, FiImage, FiCheck, FiX } from 'react-icons/fi';
import OpenErpSelect from '../../open-erp-select/ui/OpenErpSelect';

export default function BulkUploadRow({ item, updateRowData, removeRow, genreOptions, albumOptions, onPlay, isPlayingActive }) {
  
  const renderCover = () => {
    return (
      <div className="w-12 h-12 bg-white/5 border border-white/10 relative">
        {item.cover ? (
          <img src={URL.createObjectURL(item.cover)} alt="cover" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-white/5 border border-white/10 flex items-center justify-center text-white/30">
            <FiImage size={16} />
          </div>
        )}
        
        {item.status === 'uploading' && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center text-[10px] font-bold text-blue-400">{item.progress}%</div>
        )}
        {item.status === 'success' && (
          <div className="absolute inset-0 bg-green-500/80 flex items-center justify-center text-white"><FiCheck size={18} /></div>
        )}
        {item.status === 'error' && (
          <div className="absolute inset-0 bg-red-500/80 flex items-center justify-center text-white"><FiX size={18} /></div>
        )}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-[50px_2fr_1.5fr_1.5fr_1.5fr_1fr_40px] gap-4 p-3 bg-[#181818] hover:bg-[#222] border-b border-white/5 items-center transition-colors">
      <div className="flex flex-col items-center justify-center gap-1">
  {renderCover()}
  <label 
    className="cursor-pointer text-[10px] text-white/40 hover:text-pink-500"
    onClick={(e) => e.stopPropagation()} // FIX LỖI TẠI ĐÂY
  >
    Change
    <input 
      type="file" 
      accept="image/*" 
      className="hidden" 
      onChange={(e) => { 
        if (e.target.files[0]) updateRowData(item.id, 'cover', e.target.files[0]); 
      }} 
    />
  </label>
</div>

      <div className="flex flex-col justify-center">
        <input 
          value={item.title} 
          onChange={(e) => updateRowData(item.id, 'title', e.target.value)} 
          className="w-full bg-black/40 border border-white/10 focus:border-pink-500 rounded text-sm text-white px-2 py-2 outline-none transition-colors"
          placeholder="Track title..."
        />
      </div>

      <div className="flex flex-col space-y-2">
        <input 
          value={item.mainArtist} 
          onChange={(e) => updateRowData(item.id, 'mainArtist', e.target.value)} 
          className="w-full bg-black/40 border border-white/10 focus:border-pink-500 rounded text-xs text-white px-2 py-1.5 outline-none"
          placeholder="Main artist"
        />
        <input 
          value={item.featArtist} 
          onChange={(e) => updateRowData(item.id, 'featArtist', e.target.value)} 
          className="w-full bg-black/40 border border-white/10 focus:border-pink-500 rounded text-xs text-white px-2 py-1.5 outline-none"
          placeholder="Ft. artist"
        />
      </div>

      {/* CỘT GENRE SỬ DỤNG OPENERPSELECT */}
      <div className="relative">
        <OpenErpSelect 
          options={genreOptions}
          value={item.genreId}
          onChange={(val) => updateRowData(item.id, 'genreId', val)}
          placeholder="Genre..."
        />
      </div>

      {/* CỘT ALBUM SỬ DỤNG OPENERPSELECT */}
      <div className="relative">
        <OpenErpSelect 
          options={albumOptions}
          value={item.albumId}
          onChange={(val) => updateRowData(item.id, 'albumId', val)}
          allowNull={true}
          nullLabel="-- Single --"
          placeholder="Album..."
        />
      </div>

      <input 
        type="date"
        value={item.releaseDate} 
        onChange={(e) => updateRowData(item.id, 'releaseDate', e.target.value)} 
        className="w-full bg-black/40 border border-white/10 rounded text-[11px] text-white px-2 py-2 outline-none [color-scheme:dark]"
      />

      <div className="flex justify-center">
        <button onClick={() => removeRow(item.id)} className="p-2 text-white/40 hover:text-red-500 transition-colors">
          <FiTrash2 size={16} />
        </button>
      </div>
    </div>
  );
}
