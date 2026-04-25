import React from 'react';

export default function PodiumItem({ track, rank, onPlay }) {
  const rankColors = {
    1: { bg: 'from-yellow-500 to-yellow-600', border: 'border-yellow-500', text: 'text-yellow-400', crown: '👑' },
    2: { bg: 'from-gray-400 to-gray-500', border: 'border-gray-400', text: 'text-gray-300', crown: '🥈' },
    3: { bg: 'from-amber-600 to-amber-700', border: 'border-amber-600', text: 'text-amber-300', crown: '🥉' },
  };

  const style = rankColors[rank];

  return (
    <div className={`bg-gradient-to-br ${style.bg} rounded-2xl p-6 text-white shadow-2xl border-2 ${style.border} transform hover:scale-105 transition-transform duration-300`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-5xl font-black">{rank}</span>
          <span className="text-4xl">{style.crown}</span>
        </div>

        <div className="relative w-full h-40 rounded-lg overflow-hidden bg-black/30 shadow-lg">
          <img
            src={track?.CoverUrl || track?.coverUrl || '/placeholder-track.png'}
            alt={track?.Title || track?.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold line-clamp-2">{track?.Title || track?.title}</h3>
          <p className="text-sm opacity-90">{track?.ArtistName || track?.artistName || 'Unknown'}</p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/20">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold">📻 {((track?.PeriodPlays || track?.periodPlays || 0) / 1000).toFixed(1)}K</span>
          </div>
          <button
            onClick={() => onPlay(track)}
            className="px-6 py-2 bg-white/20 hover:bg-white/30 rounded-full font-semibold transition-colors"
          >
            ▶ Phát
          </button>
        </div>
      </div>
    </div>
  );
}
