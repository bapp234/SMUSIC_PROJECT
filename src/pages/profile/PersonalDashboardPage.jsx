import React, { useEffect, useState } from 'react';
import { FiClock, FiMic, FiMusic, FiPlay, FiStar } from 'react-icons/fi';
import { useAudio } from '../../context/AudioContext';

export default function PersonalDashboard({ onPlaySong }) {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({ fullName: '', avatarUrl: '/default.png', exp: 0, rank: 'Tân Binh' });
  const [stats, setStats] = useState({ hoursListened: 0, favoriteGenre: '-', totalPlays: 0 });
  const [mySongs, setMySongs] = useState([]);
  const [isLoadingSongs, setIsLoadingSongs] = useState(false);
  const [topTracks, setTopTracks] = useState([]);
  const [topArtist, setTopArtist] = useState({ name: '-', minutes: 0, imageUrl: '/default.png' });
  const [activity, setActivity] = useState([0, 0, 0, 0, 0, 0, 0]);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const { playTrack } = useAudio();

  useEffect(() => {
      const userRaw = localStorage.getItem('user');
      const user = userRaw ? JSON.parse(userRaw) : null;
      const userId = user?.id;
      if (!userId) {
        setLoading(false);
        return;
      }
      const fetchDashboardData = async () => {
        setLoading(true);
        try {
          const token = localStorage.getItem('token');
          const headers = token ? { Authorization: `Bearer ${token}` } : {};

          const profileRes = await fetch(`https://localhost:7178/api/Users/${encodeURIComponent(userId)}`, { headers });
          if (profileRes.ok) {
            const pData = await profileRes.json();
            const exp = pData.exp || 0;
            let rank = 'Tân Binh';
            if (exp >= 1000) rank = 'Idol Giới Trẻ';
            else if (exp >= 200) rank = 'Nhạc Sĩ Ngầm';
            else if (exp >= 50) rank = 'Dân Chơi Nhạc';

            setProfile({
              fullName: pData.fullName || 'User',
              avatarUrl: pData.avatarUrl || '/default.png',
              exp,
              rank
            });
          }

          const statsRes = await fetch(`https://localhost:7178/api/Users/${encodeURIComponent(userId)}/dashboard-stats`, { headers });
          if (statsRes.ok) {
            const sData = await statsRes.json();
            setStats({
              hoursListened: sData.hoursListened || 0,
              favoriteGenre: sData.favoriteGenre || '-',
              totalPlays: sData.totalPlays || 0
            });
            if (sData.topTracks) setTopTracks(sData.topTracks);
            if (sData.topArtist) setTopArtist(sData.topArtist);
            if (sData.activity) setActivity(sData.activity);
          }
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

      const fetchMySongs = async () => {
        setIsLoadingSongs(true);
        try {
          const token = localStorage.getItem('token');
          const res = await fetch(`https://localhost:7178/api/Songs/my-songs?userId=${encodeURIComponent(userId)}`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          });

          if (!res.ok) {
            setMySongs([]);
            return;
          }

          const json = await res.json().catch(() => null);
          const list = json?.data?.songs || json?.songs || json || [];
          if (Array.isArray(list)) setMySongs(list);
          else setMySongs([]);
        } catch (error) {
          setMySongs([]);
        } finally {
          setIsLoadingSongs(false);
        }
      };

      fetchDashboardData();
      fetchMySongs();
    }, []);

    if (loading) {
      return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full"></div>
        </div>
      );
    }

    return (
      <div className="no-scrollbar relative min-h-screen bg-[#050505] text-white px-6 py-8">
        <div className="pointer-events-none absolute -top-16 -left-20 w-72 h-72 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 opacity-10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-24 w-80 h-80 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 opacity-8 blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <header className="flex items-center gap-5 mb-8 bg-[#121212] p-6 rounded-2xl border border-white/5 shadow-xl">
            <img src={profile.avatarUrl} alt="avatar" className="w-20 h-20 rounded-full object-cover ring-2 ring-pink-500/50 shadow-[0_0_15px_rgba(219,39,119,0.3)]" />
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-1">Good evening, <span className="text-pink-500">{profile.fullName}</span>!</h2>
              <div className="flex items-center gap-3 mt-2">
                <span className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20 text-xs font-bold flex items-center gap-1">
                  <FiStar /> {profile.rank}
                </span>
                <span className="text-sm text-zinc-400 font-medium">EXP: {profile.exp}</span>
              </div>
            </div>
          </header>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-[#121212] p-5 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-pink-500/30 transition-colors">
              <div className="p-3 bg-pink-500/10 text-pink-500 rounded-xl"><FiClock size={22} /></div>
              <div>
                <div className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Hours Listened</div>
                <div className="text-2xl font-bold text-zinc-100 mt-1">{stats.hoursListened}</div>
              </div>
            </div>

            <div className="bg-[#121212] p-5 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-purple-500/30 transition-colors">
              <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl"><FiMic size={22} /></div>
              <div>
                <div className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Top Artist</div>
                <div className="text-xl font-bold text-zinc-100 mt-1 truncate max-w-[120px]">{topArtist.name}</div>
              </div>
            </div>

            <div className="bg-[#121212] p-5 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-emerald-500/30 transition-colors">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl"><FiMusic size={22} /></div>
              <div>
                <div className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Favorite Genre</div>
                <div className="text-xl font-bold text-zinc-100 mt-1 truncate max-w-[120px]">{stats.favoriteGenre}</div>
              </div>
            </div>

            <div className="bg-[#121212] p-5 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-blue-500/30 transition-colors">
              <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl"><FiPlay size={22} /></div>
              <div>
                <div className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Total Plays</div>
                <div className="text-2xl font-bold text-zinc-100 mt-1">{stats.totalPlays}</div>
              </div>
            </div>
          </section>

          <section className="bg-[#121212] rounded-2xl border border-white/5 p-6 mb-8">
            <h3 className="text-lg font-bold mb-6 text-zinc-100">Listening Activity</h3>
            <div className="flex items-end justify-between sm:justify-start sm:gap-8 h-48 px-2">
              {activity.map((val, idx) => (
                <div key={idx} className="flex flex-col items-center gap-3 w-8 sm:w-12 group">
                  <div className="relative w-full flex justify-center">
                    <span className="absolute -top-8 text-xs font-bold text-transparent group-hover:text-pink-400 transition-colors">{val}</span>
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-purple-600/50 to-pink-500 transition-all duration-500 group-hover:brightness-125"
                      style={{ height: `${Math.max(val * 3, 4)}px` }}
                    />
                  </div>
                  <div className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{days[idx]}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-[#121212] rounded-2xl border border-white/5 p-6 mb-8">
            <h3 className="text-lg font-bold mb-4 text-zinc-100">Your Uploaded Songs</h3>
            {isLoadingSongs ? (
              <div className="text-zinc-500 text-sm">Loading songs...</div>
            ) : !mySongs.length ? (
              <div className="text-zinc-500 text-sm p-4 bg-white/5 rounded-xl border border-dashed border-white/10 text-center">
                You haven't uploaded any songs yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {mySongs.map((song) => {
                  const audioUrl = song.audioUrl || song.audio || song.url || null;
                  const trackObj = {
                    title: song.title,
                    artistName: song.artistName || song.ArtistName || song.artist || 'Unknown',
                    audioUrl,
                    coverArt: song.coverUrl || song.cover || '/default.png',
                  };

                  return (
                    <div
                      key={song.id || song.songId || song._id || song.title}
                      onClick={() => {
                        playTrack(trackObj);
                        if (typeof onPlaySong === 'function') onPlaySong(audioUrl);
                      }}
                      className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 cursor-pointer transition-all"
                    >
                      <img
                        src={trackObj.coverArt}
                        alt={trackObj.title}
                        className="w-14 h-14 rounded-lg object-cover flex-shrink-0 shadow-md"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-zinc-100 truncate text-sm">{trackObj.title}</div>
                        <div className="text-xs text-zinc-400 truncate mt-1">
                          {trackObj.artistName} {song.composer && `• ${song.composer}`}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playTrack(trackObj);
                          if (typeof onPlaySong === 'function') onPlaySong(audioUrl);
                        }}
                        className="p-3 rounded-full bg-pink-600 text-white hover:bg-pink-500 hover:scale-105 transition-all shadow-lg"
                      >
                        <FiPlay size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[#121212] p-6 rounded-2xl border border-white/5">
              <h4 className="text-lg font-bold mb-4 text-zinc-100">Your Top 5 This Week</h4>
              {!topTracks.length ? (
                <div className="text-zinc-500 text-sm py-4 text-center">No listening history this week.</div>
              ) : (
                <div className="space-y-2">
                  {topTracks.map((s, i) => (
                    <div key={s.id || i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group">
                      <div className="text-2xl text-zinc-700 font-black w-8 text-center group-hover:text-pink-500 transition-colors">{i + 1}</div>
                      <img src={s.coverUrl || '/default.png'} alt={s.title} className="w-12 h-12 rounded-md object-cover shadow-sm" />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm text-zinc-200 truncate">{s.title}</div>
                        <div className="text-xs text-zinc-500 truncate mt-0.5">{s.artistName || 'Unknown'}</div>
                      </div>
                      <div className="text-xs font-medium text-zinc-400 bg-white/5 px-3 py-1 rounded-full">{s.plays || 0} plays</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative bg-[#121212] rounded-2xl overflow-hidden border border-white/5 p-6 min-h-[250px] group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 group-hover:opacity-50 transition-all duration-700"
                style={{ backgroundImage: `url('${topArtist.imageUrl}')`, filter: 'blur(8px) brightness(0.6)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/80 to-transparent" />

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="text-xs font-bold tracking-wider text-pink-400 uppercase mb-1">Top Artist</div>
                  <div className="text-3xl font-black text-white drop-shadow-lg">{topArtist.name}</div>
                  <div className="text-sm text-zinc-300 mt-2 font-medium">Total minutes: <span className="text-white font-bold">{topArtist.minutes}</span></div>
                </div>

                <div className="flex items-end justify-between mt-8">
                  <button className="px-5 py-2.5 rounded-full bg-white text-black text-sm font-bold hover:bg-zinc-200 transition-colors shadow-xl flex items-center gap-2">
                    <FiPlay fill="currentColor" /> Play Mix
                  </button>
                  <img src={topArtist.imageUrl} alt={topArtist.name} className="w-20 h-20 rounded-xl object-cover shadow-2xl ring-2 ring-white/10" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }