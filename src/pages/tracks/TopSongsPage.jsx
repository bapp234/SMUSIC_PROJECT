import React, { useEffect, useState } from 'react';
import { getTopSongs, getSongComments } from '../../mock/api';
import { artists as allArtists } from '../../mock/data';
import { FiMessageSquare } from 'react-icons/fi';

const GENRES = ['Pop', 'Rock', 'EDM', 'R&B', 'Classical', 'Hip-hop'];

function formatDuration(sec = 0) {
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export default function TopSongs() {
  const tabs = [
    { key: 'world', label: 'World' },
    { key: 'vietnam', label: 'Vietnam' },
    { key: 'western', label: 'Western' },
    { key: 'most_commented', label: 'Most Commented' },
    { key: 'genre', label: 'Genre' },
  ];

  const [activeChart, setActiveChart] = useState('world');
  const [loading, setLoading] = useState(true);
  const [songs, setSongs] = useState([]);
  const [showContent, setShowContent] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState(GENRES[0]);

  // deterministic genre assignment by id
  const genreFor = (song) => GENRES[song.id % GENRES.length];

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setShowContent(false);
    const animTimer = setTimeout(() => setShowContent(true), 80);

    async function load() {
      const top = await getTopSongs(50);
      if (!mounted) return;

      let list = [...top];

      if (activeChart === 'vietnam') {
        // mock filter for VN (deterministic)
        list = list.filter((s) => s.id % 3 === 0);
      } else if (activeChart === 'western') {
        list = list.filter((s) => s.id % 3 === 1);
      } else if (activeChart === 'most_commented') {
        // attach comment counts and sort
        const withComments = await Promise.all(
          list.map(async (s) => {
            const comm = await getSongComments(s.id);
            return { ...s, commentCount: (comm || []).length };
          })
        );
        list = withComments.sort((a, b) => (b.commentCount || 0) - (a.commentCount || 0)).slice(0, 50);
      } else if (activeChart === 'genre') {
        list = list.filter((s) => genreFor(s) === selectedGenre);
      }

      if (mounted) {
        setSongs(list.slice(0, 50));
        setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
      clearTimeout(animTimer);
    };
  }, [activeChart, selectedGenre]);

  if (loading) return <div className="text-white p-8">Loading...</div>;

  return (
    <div className="min-h-[60vh]">
      <h1 className="text-2xl font-semibold mb-4">Charts</h1>

      {/* Tab navigation */}
      <div className="mb-4 border-b border-white/10">
        <nav className="flex gap-2 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveChart(t.key)}
              className={`px-4 py-3 text-sm font-medium border-b-2 border-transparent transition-colors duration-150 ${
                activeChart === t.key ? 'text-primary border-primary' : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Genre sub-menu */}
      {activeChart === 'genre' && (
        <div className="mb-4">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {GENRES.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`px-3 py-2 rounded-md text-sm transition ${selectedGenre === g ? 'bg-primary text-black' : 'bg-white/5 text-white/80 hover:bg-white/6'}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Content area with fade animation */}
      <div className={`transition-all duration-300 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
        <ol className="space-y-2">
          {songs.map((s, i) => {
            const rank = i + 1;
            const rankColor = rank === 1 ? 'text-yellow-400' : rank === 2 ? 'text-gray-300' : rank === 3 ? 'text-orange-400' : 'text-white/80';
            const artistName = (allArtists.find((a) => a.id === s.artistId) || {}).name || 'Unknown';
            return (
              <li key={s.id} className="p-3 bg-white/5 rounded flex items-center gap-4 hover:bg-white/5 transition">
                <div className={`w-10 text-lg font-bold text-center ${rankColor}`}>{rank}</div>

                <div className="w-14 h-14 rounded-md overflow-hidden flex-shrink-0 bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-xs font-semibold">
                  cover
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{s.title}</div>
                  <div className="text-xs text-white/60 truncate">{artistName}</div>
                </div>

                <div className="text-sm text-white/60 flex items-center gap-2">
                  {activeChart === 'most_commented' ? (
                    <>
                      <FiMessageSquare className="text-white/60" />
                      <span className="font-medium">{s.commentCount || 0}</span>
                    </>
                  ) : (
                    <>
                      <span className="text-white/60">Plays</span>
                      <span className="font-medium">{(s.plays || 0).toLocaleString()}</span>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
