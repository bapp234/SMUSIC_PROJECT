import React from 'react';

export default function SongCard({ track, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group flex-shrink-0 w-44 cursor-pointer"
    >
      <div className="relative mb-4 rounded-xl overflow-hidden bg-white/5">
        {/* Image */}
        <div className="relative w-full aspect-square overflow-hidden">
          <img
            src={track?.coverUrl}
            alt={track?.title}
            className="w-full h-full object-cover group-hover:brightness-75 group-hover:scale-110 transition-all duration-300"
          />
          
          {/* Play Button Overlay */}
          <div className="absolute bottom-2 right-2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:scale-125 transition-transform shadow-lg hover:shadow-[0_0_30px_rgba(192,38,211,0.6)]"
              aria-label="Play"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 17.3336V6.66698C5 5.78742 5 5.34715 5.18509 5.08691C5.34664 4.85977 5.59564 4.71064 5.87207 4.67499C6.18868 4.63415 6.57701 4.84126 7.35254 5.25487L17.3525 10.5882L17.3562 10.5898C18.2132 11.0469 18.642 11.2756 18.7826 11.5803C18.9053 11.8462 18.9053 12.1531 18.7826 12.4189C18.6418 12.7241 18.212 12.9537 17.3525 13.4121L7.35254 18.7454C6.57645 19.1593 6.1888 19.3657 5.87207 19.3248C5.59564 19.2891 5.34664 19.1401 5.18509 18.9129C5 18.6527 5 18.2132 5 17.3336Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Title */}
      <h4 className="text-sm font-semibold text-white truncate">
        {track?.title}
      </h4>

      {/* Artist */}
      <p className="text-xs text-gray-400 truncate mt-1">
        {track?.artistName}
      </p>
    </div>
  );
}
