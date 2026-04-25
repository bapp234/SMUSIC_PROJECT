import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAudio } from '../../context/AudioContext';
import { albumApi } from '../../api/albumApi';
import playIcon from '../../assets/icon/Play.svg';
import shuffleIcon from '../../assets/icon/Shuffle.svg';

/**
 * Định dạng thời gian từ giây sang mm:ss
 * Nếu duration <= 0, trả về "03:30" (mặc định)
 */
function formatDuration(seconds) {
  // Xử lý duration = 0 hoặc không tồn tại
  if (!seconds || seconds <= 0) {
    return '03:30';
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Xáo trộn mảng tracks
 */
function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function AlbumDetail() {
  const { id } = useParams();
  const { playQueue, playShuffledQueue } = useAudio();
  const [albumData, setAlbumData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch album data từ API theo albumId
   */
  useEffect(() => {
    const fetchAlbumData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Gọi API getAlbumById
        const response = await albumApi.getAlbumById(id);
        
        if (response && response.data) {
          // Response.data chứa album object
          const album = response.data;
          setAlbumData({
            albumId: album.albumId,
            title: album.title,
            artist: album.artist?.fullName || 'Unknown Artist',
            artistId: album.artistId,
            coverUrl: album.coverUrl,
            releaseDate: album.releaseDate,
            genreName: album.genre?.genreName || 'Unknown',
            tracks: album.tracks || [], // Array of tracks
          });
        } else {
          setError('No album data received');
        }
      } catch (err) {
        console.error('Error fetching album data:', err);
        setError(
          err.response?.status === 404
            ? 'Album not found'
            : 'Failed to load album. Please try again.'
        );
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchAlbumData();
    }
  }, [id]);

  /**
   * Phát toàn bộ album từ bài đầu tiên
   */
  const handlePlayAll = () => {
    if (albumData?.tracks && albumData.tracks.length > 0) {
      playQueue(albumData.tracks, 0);
    }
  };

  /**
   * Phát xáo trộn toàn bộ album
   */
  const handleShuffle = () => {
    if (albumData?.tracks && albumData.tracks.length > 0) {
      playShuffledQueue(albumData.tracks);
    }
  };

  /**
   * Phát một bài hát cụ thể từ album
   */
  const handlePlayTrack = (index) => {
    if (albumData?.tracks && albumData.tracks.length > 0) {
      playQueue(albumData.tracks, index);
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto bg-[#121212]">
        {/* Header Section Skeleton */}
        <div className="sticky top-0 z-10 bg-gradient-to-b from-[#1a1a1a] to-[#121212]/0 pb-8">
          <div className="px-6 sm:px-8 pt-8 pb-6">
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
              {/* Cover Image Skeleton */}
              <div className="flex-shrink-0 w-48 h-48 sm:w-60 sm:h-60 bg-gray-800 rounded-lg animate-pulse" />
              
              {/* Album Info Skeleton */}
              <div className="flex flex-col justify-end pb-2 flex-1 space-y-4">
                <div className="h-4 w-20 bg-gray-800 rounded animate-pulse" />
                <div className="space-y-2">
                  <div className="h-12 w-full bg-gray-800 rounded animate-pulse" />
                  <div className="h-12 w-3/4 bg-gray-800 rounded animate-pulse" />
                </div>
                <div className="space-y-2 pt-4">
                  <div className="h-4 w-1/3 bg-gray-800 rounded animate-pulse" />
                  <div className="h-4 w-1/2 bg-gray-800 rounded animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar Skeleton */}
        <div className="px-6 sm:px-8 py-4 mb-8 flex gap-4">
          <div className="h-12 w-32 bg-gray-800 rounded-full animate-pulse" />
          <div className="h-12 w-32 bg-gray-800 rounded-full animate-pulse" />
        </div>

        {/* Track List Skeleton */}
        <div className="px-6 sm:px-8 pb-12">
          <div className="space-y-2">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="grid grid-cols-12 gap-4 px-4 py-3">
                <div className="col-span-1 h-4 bg-gray-800 rounded animate-pulse" />
                <div className="col-span-7 h-4 bg-gray-800 rounded animate-pulse" />
                <div className="col-span-4 h-4 bg-gray-800 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !albumData) {
    return (
      <div className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto bg-[#121212] flex items-center justify-center px-6">
        <div className="text-center">
          <div className="text-8xl mb-6">🎵</div>
          <div className="text-white text-2xl font-semibold mb-2">Album Not Found</div>
          <div className="text-gray-400 text-lg">
            {error || 'Sorry, we could not find this album.'}
          </div>
        </div>
      </div>
    );
  }

  // Main render
  const releaseYear = albumData.releaseDate
    ? new Date(albumData.releaseDate).getFullYear()
    : 'N/A';

  return (
    <div className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto bg-[#121212]">
      {/* ========== HEADER SECTION ========== */}
      <div className="flex flex-col md:flex-row items-end gap-4 md:gap-6 px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4 sm:pb-6 bg-gradient-to-b from-[#3a3a3a] to-[#121212]">
        {/* Cover Image */}
        <div className="w-40 sm:w-48 md:w-52 h-40 sm:h-48 md:h-52 flex-shrink-0 shadow-2xl">
          <img
            src={albumData.coverUrl || '/placeholder-album.png'}
            alt={albumData.title}
            className="w-full h-full object-cover rounded-md"
            onError={(e) => {
              e.target.src = '/placeholder-album.png';
            }}
          />
        </div>

        {/* Album Info */}
        <div className="flex flex-col gap-2 sm:gap-3 w-full sm:w-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-300">Album</span>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
            {albumData.title}
          </h1>
          {/* Artist & Info */}
          <div className="flex items-center gap-2 text-xs sm:text-sm md:text-base text-gray-300 font-medium mt-2">
            <span className="text-white font-bold hover:underline cursor-pointer">{albumData.artist}</span>
            <span>•</span>
            <span>{albumData.tracks?.length || 0} Tracks</span>
          </div>
        </div>
      </div>

      {/* ========== ACTION BAR & TRACK LIST CONTAINER ========== */}
      <div className="px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12">
        {/* ========== ACTION BAR ========== */}
        <div className="flex flex-row gap-3 mb-6 sm:mb-8">
          {/* Play All Button */}
          <button
            onClick={handlePlayAll}
            className="flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base flex-1 sm:flex-none rounded-full bg-black hover:bg-gray-900 border border-gray-600 hover:border-gray-400 text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <img src={playIcon} alt="Play" className="w-5 h-5" style={{ filter: 'brightness(0) invert(1)' }} />
            <span className="hidden sm:inline">Play All</span>
          </button>

          {/* Shuffle Button */}
          <button
            onClick={handleShuffle}
            className="flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base flex-1 sm:flex-none rounded-full bg-black hover:bg-gray-900 border border-gray-600 hover:border-gray-400 text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <img src={shuffleIcon} alt="Shuffle" className="w-5 h-5" style={{ filter: 'brightness(0) invert(1)' }} />
            <span className="hidden sm:inline">Shuffle</span>
          </button>
        </div>

        {/* ========== TRACK LIST ========== */}
        {albumData.tracks && albumData.tracks.length > 0 ? (
          <div className="space-y-2">
            {/* Header Row - Hide on Mobile */}
            <div className="hidden sm:grid grid-cols-12 gap-4 px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-700/50">
              <div className="col-span-1">#</div>
              <div className="col-span-7">Title</div>
              <div className="col-span-4 text-right">Duration</div>
            </div>

            {/* Track Rows */}
            {albumData.tracks.map((track, index) => (
              <div
                key={track.trackId || track.id}
                onClick={() => handlePlayTrack(index)}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-2 sm:px-4 py-3 rounded-lg hover:bg-white/10 cursor-pointer transition-all duration-300"
              >
                {/* Track Number - Hide on Mobile */}
                <div className="hidden sm:block col-span-1 text-center text-sm font-semibold text-gray-400 group-hover:text-white transition-colors">
                  {index + 1}
                </div>

                {/* Cover Thumbnail & Title - Mobile Layout */}
                <div className="sm:hidden flex items-center gap-3 col-span-1">
                  <div className="relative w-10 h-10 flex-shrink-0 rounded bg-gray-800 overflow-hidden">
                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/placeholder-track.png';
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                      <svg
                        className="w-5 h-5 text-white fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-white truncate">
                      {track.title}
                    </div>
                    <div className="text-xs text-gray-400 truncate">
                      {track.artistName || 'Unknown'}
                    </div>
                  </div>
                </div>

                {/* Desktop Layout */}
                <div className="hidden sm:grid sm:col-span-7 items-center gap-3">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 flex-shrink-0 rounded bg-gray-800 overflow-hidden">
                      <img
                        src={track.coverUrl}
                        alt={track.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = '/placeholder-track.png';
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                        <svg
                          className="w-5 h-5 text-white fill-current"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-white truncate">
                        {track.title}
                      </div>
                      <div className="text-xs text-gray-400 truncate">
                        {track.artistName || 'Unknown'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Duration - Mobile & Desktop */}
                <div className="flex items-center justify-between sm:col-span-4">
                  <span className="sm:hidden text-xs text-gray-400">Duration</span>
                  <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
                    {formatDuration(track.duration)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400">No tracks found in this album.</p>
          </div>
        )}
      </div>
    </div>
  );
}
