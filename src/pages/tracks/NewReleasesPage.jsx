    import React, { useState, useEffect } from 'react';
    import { useNavigate } from 'react-router-dom';
    import { trackApi } from '../../api/trackApi';
    import { useAudio } from '../../context/AudioContext';
    import playIcon from '../../assets/icon/Play.svg';
    import shuffleIcon from '../../assets/icon/Shuffle.svg';

    export default function NewReleasesPage() {
    const navigate = useNavigate();
    const { playTrack, playQueue, currentTrack, setIsShuffle } = useAudio();
    const [tracks, setTracks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState(null);
    const [isFetchingMore, setIsFetchingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const scrollContainerRef = React.useRef(null);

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

    // Initial fetch
    useEffect(() => {
        const fetchNewReleases = async () => {
        try {
            setIsLoading(true);
            const response = await trackApi.getNewReleases(1, 20);
            setTracks(response.data || []);
            setPagination(response.pagination);
            setCurrentPage(1);
            setHasMore(response.pagination?.hasNextPage ?? true);
            setHasError(false);
            setIsLoading(false);
        } catch (err) {
            console.error('Error fetching new releases:', err);
            setTimeout(() => {
            setHasError(true);
            setTracks([]);
            setIsLoading(false);
            }, 1500);
        }
        };
        fetchNewReleases();
    }, []);

    // Load more functionality (infinite scroll)
    const loadMore = async () => {
        if (isFetchingMore || !hasMore) return;
        
        try {
        setIsFetchingMore(true);
        // Fake delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const nextPage = currentPage + 1;
        const response = await trackApi.getNewReleases(nextPage, 20);
        
        setTracks([...tracks, ...(response.data || [])]);
        setPagination(response.pagination);
        setCurrentPage(nextPage);
        setHasMore(response.pagination?.hasNextPage ?? false);
        setIsFetchingMore(false);
        } catch (err) {
        console.error('Error loading more tracks:', err);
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
    }, [isFetchingMore, hasMore, currentPage, tracks]);

    // Retry fetch
    const retryFetch = async () => {
        try {
        setIsLoading(true);
        const response = await trackApi.getNewReleases(1, 20);
        setTracks(response.data || []);
        setPagination(response.pagination);
        setCurrentPage(1);
        setHasMore(response.pagination?.hasNextPage ?? true);
        setHasError(false);
        setIsLoading(false);
        } catch (err) {
        console.error('Error retrying:', err);
        setTimeout(() => {
            setHasError(true);
            setTracks([]);
            setIsLoading(false);
        }, 1500);
        }
    };

    const handleTrackClick = (trackIndex) => {
        playQueue(tracks, trackIndex);
    };

    // Format duration helper
    const formatDuration = (seconds) => {
        if (!seconds || seconds === 0) return '3:30';
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Format relative date
    const formatRelativeDate = (dateString) => {
        if (!dateString) return 'Recently';
        const date = new Date(dateString);
        const now = new Date();
        const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
        
        if (diffInDays === 0) return 'Today';
        if (diffInDays === 1) return 'Yesterday';
        if (diffInDays < 7) return `${diffInDays} days ago`;
        if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
        if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
        return `${Math.floor(diffInDays / 365)} years ago`;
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
                New Releases
            </h1>
            </div>
        </div>

        {/* Content */}
        <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="max-w-7xl mx-auto">
            {/* Loading State */}
            {isLoading ? (
                <div className="space-y-2">
                {Array.from({ length: 15 }).map((_, idx) => (
                    <div key={idx} className="h-16 bg-[#1f1f1f] rounded animate-pulse" />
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
            ) : tracks.length === 0 ? (
                <div className="flex items-center justify-center h-96">
                <p className="text-gray-400 text-lg">No tracks available</p>
                </div>
            ) : (
                <>
                {/* Action Bar */}
                <div className="flex flex-row gap-3 mb-6">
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

                {/* Table */}
                <div className="overflow-x-auto rounded-lg border border-gray-700/30">
                    <table className="w-full text-sm text-[#a7a7a7]">
                    <thead>
                        <tr className="border-b border-gray-700/30 bg-[#1f1f1f]/50">
                            <th className="px-2 sm:px-4 md:px-6 py-4 text-center font-semibold text-white w-12 hidden sm:table-cell">#</th>
                            <th className="px-2 sm:px-4 md:px-6 py-4 text-left font-semibold text-white">Title</th>
                            <th className="px-2 sm:px-4 md:px-6 py-4 text-right font-semibold text-white w-20 hidden sm:table-cell">Duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tracks.map((track, index) => {
                        const isCurrentTrack = currentTrack?.trackId === track.trackId || currentTrack?.id === track.id;
                        return (
                            <tr
                            key={track.trackId || track.id}
                            onClick={() => handleTrackClick(index)}
                            className={`group hover:bg-white/10 transition-colors cursor-pointer border-b border-gray-700/20 ${
                                isCurrentTrack ? 'bg-primary/10' : ''
                            }`}
                            >
                            {/* # Column */}
                            <td className="px-2 sm:px-4 md:px-6 py-3 text-center w-12 hidden sm:table-cell">
                                <div className="flex items-center justify-center h-5 w-5">
                                    <span className="group-hover:hidden text-gray-400">
                                        {index + 1}
                                    </span>
                                    <svg className="hidden group-hover:block w-4 h-4 text-primary fill-current" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </div>
                            </td>

                            {/* Title Column */}
                            <td className="px-2 sm:px-4 md:px-6 py-3 w-full">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <img
                                        src={track?.coverUrl}
                                        alt={track?.title}
                                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-sm object-cover flex-shrink-0"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <div className={`font-semibold text-sm sm:text-base truncate ${isCurrentTrack ? 'text-primary' : 'text-white'}`}>
                                            {track?.title}
                                        </div>
                                        <div className="text-xs text-[#a7a7a7] truncate">
                                            {track?.artistName}
                                        </div>
                                    </div>
                                </div>
                            </td>

                            {/* Duration Column */}
                            <td className="px-2 sm:px-4 md:px-6 py-3 text-right w-20 hidden sm:table-cell">
                                {track?.duration && track?.duration > 0 ? formatDuration(track?.duration) : '3:30'}
                            </td>
                            </tr>
                        );
                        })}
                    </tbody>
                    </table>
                </div>

                {/* Loading Footer (Infinite Scroll) */}
                {isFetchingMore && (
                    <div className="flex items-center justify-center py-8">
                    <div className="flex items-center gap-3">
                        <span className="inline-block w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                        <p className="text-gray-400 text-sm">Loading more tracks...</p>
                    </div>
                    </div>
                )}
                {!hasMore && (
                    <div className="flex items-center justify-center py-8">
                    <p className="text-gray-400 text-sm">No more tracks to load</p>
                    </div>
                )}
                </>
            )}
            </div>
        </div>
        </div>
    );
    }
