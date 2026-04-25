import React from 'react';

export default function ChartTrackItem({ track, rank, onPlay }) {
  return (
    <div className="group flex items-center gap-4 p-4 rounded-lg hover:bg-white/5 transition-all duration-300 cursor-pointer">
      <div className="flex-shrink-0 w-8 text-center font-bold text-gray-400 group-hover:text-pink-400">
        {rank}
      </div>

      <div className="relative flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden bg-gray-800 shadow-md">
        <img
          src={track?.CoverUrl || track?.coverUrl || '/placeholder-track.png'}
          alt={track?.Title || track?.title}
          className="w-full h-full object-cover group-hover:brightness-110 transition-all"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
          <svg className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity fill-current" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-white font-semibold truncate group-hover:text-pink-400 transition-colors">
          {track?.Title || track?.title}
        </h4>
        <p className="text-sm text-gray-400 truncate">
          {track?.ArtistName || track?.artistName || 'Unknown'}
        </p>
      </div>

      <div className="hidden md:flex items-center gap-6 flex-shrink-0 text-sm text-gray-500 whitespace-nowrap">
        <span className="px-3 py-1 bg-gray-800/50 rounded-full text-xs font-medium">
          {track?.GenreName || track?.genreName || 'N/A'}
        </span>
        <span className="font-semibold text-gray-300">
          📻 {((track?.PeriodPlays || track?.periodPlays || 0) / 1000).toFixed(1)}K
        </span>
      </div>

      <button
        onClick={() => onPlay(track)}
        className="flex-shrink-0 px-4 py-2 bg-pink-600/20 hover:bg-pink-600/40 rounded-lg font-semibold text-pink-300 transition-colors border border-pink-600/30 hover:border-pink-600/60"
      >
        ▶ Phát
      </button>
    </div>
  );
}
