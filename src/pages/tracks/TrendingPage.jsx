import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackApi } from '../../api/trackApi';
import { useAudio } from '../../context/AudioContext';
import playIcon from '../../assets/icon/Play.svg';
import shuffleIcon from '../../assets/icon/Shuffle.svg';

export default function TrendingPage() {
  const navigate = useNavigate();
  const { playTrack, playQueue, currentTrack, setIsShuffle } = useAudio();
  const [tracks, setTracks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

   // Shuffle array helper
    const shuffleArray = (arr) => {
      const shuffled = [...arr];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    };

    // Play All handler
    const handlePlayAll = () => {
      if (tracks.length > 0) {
        playQueue(tracks, 0);
      }
    };

    // Shuffle Play handler
    const handleShuffle = () => {
      if (tracks.length > 0) {
        const shuffledTracks = shuffleArray(tracks);
        playQueue(shuffledTracks, 0);
        setIsShuffle(true);
      }
    };
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        setIsLoading(true);
        const response = await trackApi.getTrendingTracks(20);
        const trackData = response.data || response || [];
        setTracks(Array.isArray(trackData) ? trackData : []);
        setHasError(false);
      } catch (err) {
        console.error('Error fetching trending:', err);
        setHasError(true);
        setTracks([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTrending();
  }, []);

  const handleTrackClick = (index) => {
    if (tracks.length > 0) {
      playQueue(tracks, index);
    }
  };

  const retryFetch = async () => {
    try {
      setIsLoading(true);
      const response = await trackApi.getTrendingTracks(20);
      const trackData = response.data || response || [];
      setTracks(Array.isArray(trackData) ? trackData : []);
      setHasError(false);
    } catch (err) {
      console.error('Error retrying:', err);
      setHasError(true);
      setTracks([]);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto bg-[#121212] px-4 md:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Top Trending</h1>
          <div className="flex flex-col gap-2 mt-6">
            {Array.from({ length: 15 }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 rounded-lg bg-gray-800/50 animate-pulse">
                <div className="w-6 h-4 bg-gray-700 rounded" />
                <div className="w-12 h-12 bg-gray-700 rounded-md" />
                <div className="flex-1 flex flex-col gap-2">
                  <div className="h-4 bg-gray-700 rounded w-3/4" />
                  <div className="h-3 bg-gray-700 rounded w-1/2" />
                </div>
                <div className="h-4 bg-gray-700 rounded w-20 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto bg-[#121212] flex flex-col items-center justify-center px-4">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-4 md:left-8 flex items-center gap-2 text-primary hover:text-orange-300 transition font-semibold"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Trở về
        </button>
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <p className="text-white text-xl font-semibold mb-2">Failed to Load Trending</p>
          <p className="text-gray-400 mb-6">Please try again later</p>
          <button
            onClick={retryFetch}
            className="px-6 py-2 bg-primary text-black font-semibold rounded-lg hover:opacity-90 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto bg-[#121212]">
      <div className="px-4 md:px-8 py-6">
          {/* Simple Header */}
        <div className="bg-[#121212] sticky top-0 z-10 px-3 sm:px-6 py-3 sm:py-4 border-b border-gray-700/30">
            <div className="max-w-7xl mx-auto flex items-center gap-3 sm:gap-4">
            <button
                onClick={() => navigate(-1)}
                className="p-2 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-all flex-shrink-0"
                aria-label="Go back"
            >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                Top Trending
            </h1>
            </div>
                {/* Action Bar */}
                <div className="flex flex-row gap-3 mb-6 mt-6">
                    {/* Play All Button */}
                    <button
                        onClick={handlePlayAll}
                        className="flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base flex-1 sm:flex-none rounded-full bg-black hover:bg-gray-900 border border-gray-600 hover:border-gray-400 text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                        <img src={playIcon} alt="Play" className="w-5 h-5" style={{ filter: 'brightness(0) invert(1)' }} />
                        <span className="hidden sm:inline">Play All</span>
                    </button>
                    {/* Shuffle Play Button */}
                    <button
                        onClick={handleShuffle}
                        className="flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base flex-1 sm:flex-none rounded-full bg-black hover:bg-gray-900 border border-gray-600 hover:border-gray-400 text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                        <img src={shuffleIcon} alt="Shuffle" className="w-5 h-5" style={{ filter: 'brightness(0) invert(1)' }} />
                        <span className="hidden sm:inline">Shuffle</span>
                    </button>
                </div>
          {tracks.length > 0 ? (
            <div className="flex flex-col gap-2 mt-6">
              {tracks.map((track, index) => (
                <div
                  key={track.id || track.trackId || index}
                  onClick={() => handleTrackClick(index)}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/10 cursor-pointer transition-colors group"
                >
                  <span className="w-6 text-center text-gray-400 font-bold group-hover:text-orange-400 flex-shrink-0">
                    {index + 1}
                  </span>

                  <div className="relative w-12 h-12 flex-shrink-0 rounded-md overflow-hidden bg-gray-800">
                    <img
                      src={track.coverUrl || track.thumbnailUrl || '/placeholder-track.png'}
                      alt={track.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = '/placeholder-track.png';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white fill-current opacity-0 group-hover:opacity-100 transition-opacity duration-300" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-white font-semibold truncate group-hover:text-primary transition-colors">
                      {track.title}
                    </span>
                    <span className="text-gray-400 text-sm truncate">
                      {track.artist || track.artistName || 'Unknown'}
                    </span>
                  </div>

                  <div className="hidden md:flex items-center gap-2 md:gap-4 flex-shrink-0 text-xs md:text-sm text-gray-500 whitespace-nowrap">
                    {(track.playCount || track.playCount === 0) && (
                      <span>📻 {(track.playCount / 1000).toFixed(1)}K</span>
                    )}
                    {(track.likeCount || track.likeCount === 0) && (
                      <span>❤️ {(track.likeCount / 1000).toFixed(1)}K</span>
                    )}
                    {track.fakeLikes && !track.likeCount && (
                      <span>❤️ {(track.fakeLikes / 1000).toFixed(1)}K</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No trending tracks found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
