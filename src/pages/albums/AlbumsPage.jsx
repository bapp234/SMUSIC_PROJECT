import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { albumApi } from '../../api/albumApi';

export default function AlbumsPage() {
  const navigate = useNavigate();
  const [albums, setAlbums] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const scrollContainerRef = React.useRef(null);

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        setIsLoading(true);
        const response = await albumApi.getAlbums(1, 20);
        const albumData = response.data?.data || response.data || [];
        setAlbums(albumData);
        setPagination(response.pagination);
        setCurrentPage(1);
        setHasMore(response.pagination?.hasNextPage ?? true);
        setHasError(false);
        setIsLoading(false);
      } catch (err) {
        console.error('Error fetching albums:', err);
        setTimeout(() => {
          setHasError(true);
          setAlbums([]);
          setIsLoading(false);
        }, 1500);
      }
    };
    fetchAlbums();
  }, []);

  // Load more functionality (infinite scroll)
  const loadMore = async () => {
    if (isFetchingMore || !hasMore) return;

    try {
      setIsFetchingMore(true);
      await new Promise(resolve => setTimeout(resolve, 1500));

      const nextPage = currentPage + 1;
      const response = await albumApi.getAlbums(nextPage, 20);
      const albumData = response.data?.data || response.data || [];

      setAlbums([...albums, ...albumData]);
      setPagination(response.pagination);
      setCurrentPage(nextPage);
      setHasMore(response.pagination?.hasNextPage ?? false);
      setIsFetchingMore(false);
    } catch (err) {
      console.error('Error loading more albums:', err);
      setIsFetchingMore(false);
    }
  };

  // Scroll event handler
  useEffect(() => {
    const handleScroll = (e) => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const { scrollTop, clientHeight, scrollHeight } = container;
      if (scrollTop + clientHeight >= scrollHeight - 50 && !isFetchingMore && hasMore) {
        loadMore();
      }
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [isFetchingMore, hasMore, currentPage, albums]);

  // Retry fetch
  const retryFetch = async () => {
    try {
      setIsLoading(true);
      const response = await albumApi.getAlbums(1, 20);
      const albumData = response.data?.data || response.data || [];
      setAlbums(albumData);
      setPagination(response.pagination);
      setCurrentPage(1);
      setHasMore(response.pagination?.hasNextPage ?? true);
      setHasError(false);
      setIsLoading(false);
    } catch (err) {
      console.error('Error retrying:', err);
      setTimeout(() => {
        setHasError(true);
        setAlbums([]);
        setIsLoading(false);
      }, 1500);
    }
  };

  return (
    <div ref={scrollContainerRef} className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto bg-[#121212]">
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
            Featured Albums
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="max-w-7xl mx-auto">
          {/* Loading State */}
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {Array.from({ length: 15 }).map((_, idx) => (
                <div key={idx} className="bg-[#1f1f1f] rounded-lg overflow-hidden animate-pulse">
                  <div className="w-full aspect-square bg-gray-800 rounded-lg mb-3"></div>
                  <div className="px-3 space-y-2 pb-3">
                    <div className="h-4 bg-gray-800 rounded w-full"></div>
                    <div className="h-3 bg-gray-800 rounded w-3/4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : hasError ? (
            <div className="flex items-center justify-center h-96">
              <div className="text-center max-w-sm">
                <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-white text-lg font-semibold mb-2">Cannot load data</p>
                <p className="text-gray-400 text-sm mb-6">Please check your internet connection and try again</p>
                <button
                  onClick={retryFetch}
                  className="px-6 py-2 bg-primary hover:bg-primary/80 text-white font-semibold rounded-full transition-all duration-300"
                >
                  Retry
                </button>
              </div>
            </div>
          ) : albums.length === 0 ? (
            <div className="flex items-center justify-center h-96">
              <p className="text-gray-400 text-lg">No albums available</p>
            </div>
          ) : (
            <>
              {/* Albums Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {albums.map((album) => (
                  <div
                    key={album.albumId}
                    onClick={() => navigate(`/album/${album.albumId}`)}
                    className="group cursor-pointer"
                  >
                    <div className="relative mb-3 overflow-hidden rounded-lg bg-white/5">
                      <img
                        src={album.coverUrl}
                        alt={album.title}
                        className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.src = '/placeholder-album.png';
                        }}
                      />
                    </div>
                    <h3 className="text-white font-medium truncate group-hover:text-primary transition-colors">
                      {album.title}
                    </h3>
                    <p className="text-gray-400 text-sm truncate">{album.artist?.fullName || 'Unknown Artist'}</p>
                  </div>
                ))}
              </div>

              {/* Loading Footer (Infinite Scroll) */}
              {isFetchingMore && (
                <div className="flex items-center justify-center py-8">
                  <div className="flex items-center gap-3">
                    <span className="inline-block w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                    <p className="text-gray-400 text-sm">Loading more albums...</p>
                  </div>
                </div>
              )}
              {!hasMore && (
                <div className="flex items-center justify-center py-8">
                  <p className="text-gray-400 text-sm">No more albums to load</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
