import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { trackApi } from '../../api/trackApi';
import { albumApi } from '../../api/albumApi';
import { useAudio } from '../../context/AudioContext';
import { useAuth } from '../../context/AuthContext';
import { getGuestHistory } from '../../utils/guestHistoryService';
import BannerCarousel from '../../components/body/BannerCarousel';
import Section from '../../shared/ui/Section';
import SongCard from '../../entities/track/ui/SongCard';

export default function MainContent() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { playTrack, listeningHistory, playQueue } = useAudio();
  const [recentTracks, setRecentTracks] = useState([]);
  const [guestHistory, setGuestHistory] = useState([]);
  const [trendingTracks, setTrendingTracks] = useState([]);
  const [featuredAlbums, setFeaturedAlbums] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isLoadingTrending, setIsLoadingTrending] = useState(true);
  const [isLoadingAlbums, setIsLoadingAlbums] = useState(true);
  

  useEffect(() => {
    // Nếu là khách, load guest history
    if (!user) {
      const history = getGuestHistory();
      setGuestHistory(history);
      setRecentTracks(history);
      setIsLoading(false);
      setHasError(false);
      return;
    }

    // Nếu là member, gọi API
    const fetchNewReleases = async () => {
      try {
        setIsLoading(true);
        const response = await trackApi.getNewReleases(1, 20);
        setRecentTracks(response.data || []);
        setGuestHistory([]);
        setHasError(false);
        setIsLoading(false);
      } catch (err) {
        console.error('Error fetching new releases:', err);
        
        setTimeout(() => {
          setHasError(true);
          setRecentTracks([]);
          setIsLoading(false);
        }, 1500);
      }
    };
    fetchNewReleases();
  }, [user]);

  useEffect(() => {
    const fetchTrendingTracks = async () => {
      try {
        setIsLoadingTrending(true);
        const response = await trackApi.getTrendingTracks(5);
        const trackData = response.data || response || [];
        setTrendingTracks(Array.isArray(trackData) ? trackData : []);
        setIsLoadingTrending(false);
      } catch (err) {
        console.error('Error fetching trending tracks:', err);
        setTimeout(() => {
          setIsLoadingTrending(false);
          setTrendingTracks([]);
        }, 1500);
      }
    };
    fetchTrendingTracks();
  }, []);

  useEffect(() => {
    const fetchFeaturedAlbums = async () => {
      try {
        setIsLoadingAlbums(true);
        const response = await albumApi.getAlbums(1, 6);
        const albumData = response.data?.data || response.data || [];
        setFeaturedAlbums(albumData);
        setIsLoadingAlbums(false);
      } catch (err) {
        console.error('Error fetching featured albums:', err);
        setIsLoadingAlbums(false);
        setFeaturedAlbums([]);
      }
    };
    fetchFeaturedAlbums();
  }, []);
const handlePlayBuiTruongLinh = () => {
    const btlPlaylist = recentTracks.filter(track => track.artistName === "Bùi Trường Linh");
    if (btlPlaylist.length > 0) {
        playQueue(btlPlaylist, 0);
    }
};

  const handleTrackClick = (track) => {
    playTrack(track);
  };

  const handleTrendingTrackClick = (index) => {
    if (trendingTracks.length > 0) {
      playQueue(trendingTracks, index);
    }
  };

  const retryFetchNewReleases = async () => {
    try {
      setIsLoading(true);
      const response = await trackApi.getNewReleases(1, 20);
      setRecentTracks(response.data || []);
      setHasError(false);
      setIsLoading(false);
    } catch (err) {
      console.error('Error retrying new releases:', err);
      
      setTimeout(() => {
        setHasError(true);
        setRecentTracks([]);
        setIsLoading(false);
      }, 1500);
    }
  };

  const retryFetchTrending = async () => {
    try {
      setIsLoadingTrending(true);
      const response = await trackApi.getTrendingTracks(5);
      const trackData = response.data || response || [];
      setTrendingTracks(Array.isArray(trackData) ? trackData : []);
      setIsLoadingTrending(false);
    } catch (err) {
      console.error('Error retrying trending:', err);
      setTimeout(() => {
        setIsLoadingTrending(false);
        setTrendingTracks([]);
      }, 1500);
    }
  };

  return (
    <main className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      <div className="space-y-6 sm:space-y-8">
        <BannerCarousel />

        {(listeningHistory.length > 0 || guestHistory.length > 0) && (
          <section>
            <h3 className="text-lg sm:text-2xl font-semibold mb-3 sm:mb-4">Recently Played</h3>
            <div className="flex gap-6 overflow-x-auto pb-4 -mx-2 px-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory">
              {(user ? listeningHistory : guestHistory).map((track) => (
                <div 
                  key={track?.TrackId || track?.id || track?.trackId} 
                  className="snap-start cursor-pointer"
                  onClick={() => handleTrackClick(track)}
                >
                  <SongCard
                    track={track}
                  />
                </div>
              ))}
            </div>

            {!user && guestHistory.length > 0 && (
              <div className="mt-4 p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg flex items-center justify-between gap-3 animate-pulse hover:animate-none transition-all duration-300">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-purple-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                  <span className="text-sm text-gray-200">
                    Danh sách này sẽ biến mất sau <strong>3 ngày</strong>. Đăng nhập ngay để lưu vĩnh viễn!
                  </span>
                </div>
                <button
                  onClick={() => navigate('/auth/login')}
                  className="flex-shrink-0 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-semibold text-white text-sm transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  Đăng nhập
                </button>
              </div>
            )}
          </section>
        )}

        <section>
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h3 className="text-lg sm:text-2xl font-semibold">New Releases</h3>
           <Link
              to="/new-releases"
              className="text-sm text-gray-400 hover:text-primary transition-all duration-300"
            >
              See more
            </Link>
            </div>
          {isLoading ? (
            <div className="flex gap-6 overflow-x-auto pb-4 -mx-2 px-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={`skeleton-new-releases-${index}`} className="snap-start flex-shrink-0 animate-pulse">
                  <div className="w-40 h-40 rounded-xl bg-gray-800"></div>
                </div>
              ))}
            </div>
          ) : hasError ? (
            <div className="flex flex-col items-center justify-center py-12 px-6 bg-gradient-to-br from-red-900/10 to-red-800/5 rounded-lg border border-red-500/20">
              <svg className="w-16 h-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-300 text-lg font-semibold mb-2">Cannot load data</p>
              <p className="text-gray-400 text-sm text-center mb-4">Please check your internet connection and try again</p>
              <button
                onClick={retryFetchNewReleases}
                className="px-6 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg transition-all duration-300"
              >
                Reload
              </button>
            </div>
          ) : recentTracks.length === 0 ? (
            <div className="text-gray-400 py-8 text-center">No tracks available</div>
          ) : (
            <div className="flex gap-6 overflow-x-auto pb-4 -mx-2 px-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory">
              {recentTracks.map((track) => (
                <div 
                  key={track?.TrackId || track?.id || track?.trackId} 
                  className="snap-start cursor-pointer"
                  onClick={() => handleTrackClick(track)}
                >
                  <SongCard
                    track={track}
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-2xl font-bold text-white">Featured Albums</h2>
            <Link
              to="/albums"
              className="text-sm text-gray-400 hover:text-primary transition-all duration-300"
            >
              See more
            </Link>
          </div>
          {isLoadingAlbums ? (
            <div className="flex gap-6 overflow-x-auto pb-4 -mx-2 px-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={`skeleton-albums-${index}`} className="snap-start flex-shrink-0 w-48 bg-white/5 p-4 rounded-xl animate-pulse">
                  <div className="w-full h-40 bg-gray-800 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-800 rounded mb-2"></div>
                  <div className="h-3 bg-gray-800 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : featuredAlbums.length > 0 ? (
            <div className="flex gap-6 overflow-x-auto pb-4 -mx-2 px-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory">
              {featuredAlbums.map((album) => (
                <div
                  key={album.albumId}
                  onClick={() => navigate(`/album/${album.albumId}`)}
                  className="snap-start flex-shrink-0 w-48 bg-white/5 p-4 rounded-xl cursor-pointer hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="relative mb-4">
                    <img
                      src={album.coverUrl}
                      alt={album.title}
                      className="w-full h-40 object-cover rounded-lg shadow-lg group-hover:brightness-110 transition-all duration-300"
                    />
                  </div>
                  <h3 className="text-white font-semibold truncate">{album.title}</h3>
                  <p className="text-gray-400 text-sm truncate">
                    {album.artist?.fullName || 'Unknown Artist'}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-gray-400 py-8 text-center">No albums available</div>
          )}
        </section>

        <section>
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h3 className="text-lg sm:text-2xl font-semibold">Trending</h3>
            <Link
              to="/trending"
              className="text-sm text-gray-400 hover:text-primary transition-all duration-300"
            >
              See more
            </Link>
          </div>

          {isLoadingTrending ? (
            <>
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div key={`skeleton-trending-${index}`} className="flex items-center gap-4 p-3">
                    <div className="flex-shrink-0 w-6 h-4 animate-pulse bg-gray-800 rounded"></div>
                    <div className="flex-shrink-0 w-14 h-14 animate-pulse bg-gray-800 rounded"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 animate-pulse bg-gray-800 rounded w-1/3"></div>
                      <div className="h-3 animate-pulse bg-gray-800 rounded w-1/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : hasError ? (
            <div className="flex flex-col items-center justify-center py-12 px-6 bg-gradient-to-br from-red-900/10 to-red-800/5 rounded-lg border border-red-500/20">
              <svg className="w-16 h-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-300 text-lg font-semibold mb-2">Cannot load data</p>
              <p className="text-gray-400 text-sm text-center mb-4">Please check your internet connection and try again</p>
              <button
                onClick={retryFetchTrending}
                className="px-6 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg transition-all duration-300"
              >
                Reload
              </button>
            </div>
          ) : trendingTracks.length > 0 ? (
            <div className="space-y-3">
              {trendingTracks.map((track, index) => (
                <div
                  key={track?.TrackId || track?.id || track?.trackId || `trending-${index}`}
                  onClick={() => handleTrendingTrackClick(index)}
                  className="group flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex-shrink-0 w-6 text-center font-semibold text-gray-400 group-hover:text-orange-400 transition-all duration-300">
                    {index + 1}
                  </div>

                  <div className="relative flex-shrink-0 w-14 h-14 rounded overflow-hidden bg-white/5">
                    <img
                      src={track?.coverUrl || track?.thumbnailUrl || '/placeholder-track.png'}
                      alt={track?.title}
                      className="w-full h-full object-cover group-hover:brightness-75 transition-all duration-300"
                      onError={(e) => {
                        e.target.src = '/placeholder-track.png';
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 17.3336V6.66698C5 5.78742 5 5.34715 5.18509 5.08691C5.34664 4.85977 5.59564 4.71064 5.87207 4.67499C6.18868 4.63415 6.57701 4.84126 7.35254 5.25487L17.3525 10.5882L17.3562 10.5898C18.2132 11.0469 18.642 11.2756 18.7826 11.5803C18.9053 11.8462 18.9053 12.1531 18.7826 12.4189C18.6418 12.7241 18.212 12.9537 17.3525 13.4121L7.35254 18.7454C6.57645 19.1593 6.1888 19.3657 5.87207 19.3248C5.59564 19.2891 5.34664 19.1401 5.18509 18.9129C5 18.6527 5 18.2132 5 17.3336Z"/>
                      </svg>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-white truncate">
                      {track?.title}
                    </div>
                    <div className="text-xs text-gray-400 truncate">
                      {track?.artist || track?.artistName || 'Unknown'}
                    </div>
                  </div>

                  <div className="hidden md:flex items-center gap-2 flex-shrink-0 text-xs text-gray-500 white space-nowrap">
                    {(track?.playCount || track?.playCount === 0) && (
                      <span>📻 {(track.playCount / 1000).toFixed(1)}K</span>
                    )}
                    {(track?.likeCount || track?.likeCount === 0) && (
                      <span>❤️ {(track.likeCount / 1000).toFixed(1)}K</span>
                    )}
                    {track?.fakeLikes && !track?.likeCount && (
                      <span>❤️ {(track.fakeLikes / 1000).toFixed(1)}K</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
