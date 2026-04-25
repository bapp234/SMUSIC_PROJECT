import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAudio } from '../../context/AudioContext';
import { trackApi } from '../../api/trackApi';
import playIcon from '../../assets/icon/Play.svg';

function formatDuration(seconds) {
  if (!seconds) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { playQueue } = useAudio();
  const [results, setResults] = useState({ tracks: [], albums: [], artists: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (!query.trim()) {
      setResults({ tracks: [], albums: [], artists: [] });
      setError(null);
      return;
    }

    const fetchSearchResults = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await trackApi.searchTracks(query);
        const data = response.data || response;
        
        // Handle both new structure { tracks, albums, artists } and legacy structure
        if (Array.isArray(data)) {
          setResults({ tracks: data, albums: [], artists: [] });
        } else {
          setResults(data || { tracks: [], albums: [], artists: [] });
        }
      } catch (err) {
        console.error('Error searching tracks:', err);
        setError('Failed to search tracks. Please try again.');
        setResults({ tracks: [], albums: [], artists: [] });
      } finally {
        setIsLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  const handlePlayTrack = (track, allTracks) => {
    if (allTracks && allTracks.length > 0) {
      const index = allTracks.findIndex(t => (t.trackId || t.id) === (track.trackId || track.id));
      playQueue(allTracks, index >= 0 ? index : 0);
    }
  };

  // Safe data extraction
  const tracks = results?.tracks || [];
  const albums = results?.albums || [];
  const artists = results?.artists || [];
  const hasResults = tracks.length > 0 || albums.length > 0 || artists.length > 0;
  const topArtist = artists.length > 0 ? artists[0] : null;

  // Loading State
  if (isLoading) {
    return (
      <div className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto px-6 py-8 flex items-center justify-center">
        <div className="flex flex-col items-center justify-center pt-32 pb-32">
          <div className="w-12 h-12 border-4 border-teal-500/20 border-t-teal-400 rounded-full animate-spin mb-4 shadow-[0_0_15px_rgba(45,212,191,0.5)]"></div>
          <p className="text-gray-400 font-medium tracking-wide">Searching...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto px-6 py-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        {query && (
          <div className="pt-4 pb-6">
            <h1 className="text-4xl font-bold text-white mb-6 tracking-tight">Search Results</h1>

            {/* Tabs Row */}
            <div className="flex gap-8 border-b border-white/10">
              {['all', 'songs', 'albums', 'artists', 'playlists'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-1 font-medium transition-colors capitalize ${
                    activeTab === tab
                      ? 'text-white border-b-2 border-teal-400'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="text-white text-lg font-medium mb-1">Something went wrong</div>
              <div className="text-gray-400 text-sm">{error}</div>
            </div>
          </div>
        )}

        {/* No Results State */}
        {!isLoading && !error && !hasResults && query && (
          <div className="pt-20 text-center">
            <h2 className="text-2xl font-bold text-white mb-2">No results found for "{query}"</h2>
            <p className="text-gray-400">Please check your spelling or try different keywords.</p>
          </div>
        )}

        {/* ALL TAB */}
        {!isLoading && hasResults && activeTab === 'all' && (
          <div className="space-y-8 mt-4">
            {/* Top Result - Artist Card */}
            {topArtist && (
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                <h2 className="text-2xl font-bold text-white mb-6">Top result</h2>
                <div className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <img
                      src={topArtist.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(topArtist.fullName || 'Artist')}&background=random`}
                      alt={topArtist.fullName}
                      className="w-24 h-24 rounded-full object-cover shadow-lg"
                    />
                    <div>
                      <div className="text-teal-400 text-xl font-bold hover:underline">
                        {topArtist.fullName}
                      </div>
                      <div className="text-gray-400 text-sm mt-1">Artist</div>
                    </div>
                  </div>
                  <button className="px-5 py-1.5 border border-gray-400 text-white rounded-full text-sm font-medium hover:border-white transition-colors">
                    Follow
                  </button>
                </div>
              </div>
            )}

            {/* Songs Section - Limited Grid */}
            {tracks.length > 0 ? (
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Songs</h2>
                  <span className="text-gray-400 text-sm hover:text-white cursor-pointer font-medium">More</span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-2 gap-x-6">
                  {tracks.slice(0, 6).map((track, index) => (
                    <div
                      key={track.trackId || track.id}
                      onClick={() => handlePlayTrack(track, tracks)}
                      className="group flex items-center gap-4 p-2 rounded-lg hover:bg-white/10 cursor-pointer transition-all duration-200"
                    >
                      {/* Cover Image */}
                      <div className="relative flex-shrink-0 w-14 h-14 rounded overflow-hidden bg-white/5">
                        <img
                          src={track.coverUrl}
                          alt={track.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40">
                          <img
                            src={playIcon}
                            alt="Play"
                            className="w-5 h-5"
                            style={{ filter: 'brightness(0) invert(1)' }}
                          />
                        </div>
                      </div>

                      {/* Track Info */}
                      <div className="flex flex-col flex-1 min-w-0">
                        <span className="text-white font-medium truncate">{track.title}</span>
                        <span className="text-teal-400 text-sm truncate hover:underline">
                          {track.artistName}
                        </span>
                      </div>

                      {/* Duration */}
                      <div className="flex-shrink-0 text-sm text-gray-500">
                        {formatDuration(track.duration)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-gray-500 mt-4">No tracks found.</p>
            )}

            {/* Albums Row */}
            {albums.length > 0 && (
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Albums</h2>
                  <span className="text-gray-400 text-sm hover:text-white cursor-pointer font-medium">More</span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {albums.slice(0, 4).map((album) => (
                    <div key={album.albumId || album.id} className="group cursor-pointer">
                      <div className="relative mb-3 overflow-hidden rounded-lg bg-white/5">
                        <img
                          src={album.coverUrl}
                          alt={album.title}
                          className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <h3 className="text-white font-medium truncate group-hover:text-teal-400 transition-colors">
                        {album.title}
                      </h3>
                      <p className="text-gray-400 text-sm truncate">{album.artistName}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* SONGS TAB */}
        {!isLoading && tracks.length > 0 && activeTab === 'songs' && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl mt-4">
            <h2 className="text-2xl font-bold text-white mb-6">All Songs</h2>
            {tracks.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-2 gap-x-6">
                {tracks.map((track, index) => (
                  <div
                    key={track.trackId || track.id}
                    onClick={() => handlePlayTrack(track, tracks)}
                    className="group flex items-center gap-4 p-2 rounded-lg hover:bg-white/10 cursor-pointer transition-all duration-200"
                  >
                    {/* Cover Image */}
                    <div className="relative flex-shrink-0 w-14 h-14 rounded overflow-hidden bg-white/5">
                      <img
                        src={track.coverUrl}
                        alt={track.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40">
                        <img
                          src={playIcon}
                          alt="Play"
                          className="w-5 h-5"
                          style={{ filter: 'brightness(0) invert(1)' }}
                        />
                      </div>
                    </div>

                    {/* Track Info */}
                    <div className="flex flex-col flex-1 min-w-0">
                      <span className="text-white font-medium truncate">{track.title}</span>
                      <span className="text-teal-400 text-sm truncate hover:underline">
                        {track.artistName}
                      </span>
                    </div>

                    {/* Duration */}
                    <div className="flex-shrink-0 text-sm text-gray-500">
                      {formatDuration(track.duration)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 mt-4">No tracks found.</p>
            )}
          </div>
        )}

        {/* ALBUMS TAB */}
        {!isLoading && albums.length > 0 && activeTab === 'albums' && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl mt-4">
            <h2 className="text-2xl font-bold text-white mb-6">Albums</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {albums.map((album) => (
                <div key={album.albumId || album.id} className="group cursor-pointer">
                  <div className="relative mb-3 overflow-hidden rounded-lg bg-white/5">
                    <img
                      src={album.coverUrl}
                      alt={album.title}
                      className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-white font-medium truncate group-hover:text-teal-400 transition-colors">
                    {album.title}
                  </h3>
                  <p className="text-gray-400 text-sm truncate">{album.artistName}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ARTISTS TAB */}
        {!isLoading && artists.length > 0 && activeTab === 'artists' && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl mt-4">
            <h2 className="text-2xl font-bold text-white mb-6">Artists</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {artists.map((artist) => (
                <div key={artist.artistId || artist.id} className="group cursor-pointer text-center">
                  <div className="relative mb-3 overflow-hidden rounded-full bg-white/5 w-40 h-40 mx-auto">
                    <img
                      src={artist.coverUrl || artist.imageUrl}
                      alt={artist.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-white font-medium truncate group-hover:text-teal-400 transition-colors">
                    {artist.name || artist.artistName}
                  </h3>
                  <p className="text-gray-400 text-sm">Artist</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Prompt Message */}
        {!query && !isLoading && !hasResults && (
          <div className="text-center py-20">
            <div className="text-white text-2xl font-bold mb-2">Search for tracks</div>
            <div className="text-gray-400">Use the search bar above to discover your favorite tracks</div>
          </div>
        )}
      </div>
    </div>
  );
}
