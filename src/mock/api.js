import { songs, playlists, artists, libraries, users, posts, comments } from './data';

const delay = (ms = 200) => new Promise((res) => setTimeout(res, ms));

export async function search(q = '') {
  await delay(200);
  const query = (q || '').toString().trim().toLowerCase();

  const foundSongs = songs.filter((s) => {
    if (!query) return true;
    const artist = artists.find((a) => a.id === s.artistId)?.name || '';
    return s.title.toLowerCase().includes(query) || artist.toLowerCase().includes(query);
  });

  const foundPlaylists = playlists.filter((p) => !query || p.title.toLowerCase().includes(query));
  const foundArtists = artists.filter((a) => !query || a.name.toLowerCase().includes(query));

  return { songs: foundSongs, playlists: foundPlaylists, artists: foundArtists };
}

export async function getPlaylistById(id) {
  await delay(150);
  const pl = playlists.find((p) => p.id.toString() === id.toString());
  if (!pl) return null;
  const tracks = pl.tracks.map((tid) => songs.find((s) => s.id === tid)).filter(Boolean);
  return { ...pl, tracks };
}

export async function getArtistById(id) {
  await delay(150);
  const art = artists.find((a) => a.id.toString() === id.toString());
  if (!art) return null;
  const popularTracks = songs.filter((s) => s.artistId === art.id).slice(0, 10);
  const albums = [
    { id: 'al1', title: `${art.name} — Debut`, year: 2020 },
    { id: 'al2', title: `${art.name} — Remixes`, year: 2022 },
  ];
  return { artist: art, popularTracks, albums };
}

export async function getLibrary(userId = 1) {
  await delay(120);
  const lib = libraries[userId] || { favorites: [], playlists: [], uploads: [] };
  return {
    favorites: lib.favorites.map((id) => songs.find((s) => s.id === id)).filter(Boolean),
    playlists: lib.playlists.map((pid) => playlists.find((p) => p.id === pid)).filter(Boolean),
    uploads: lib.uploads.map((id) => songs.find((s) => s.id === id)).filter(Boolean),
  };
}

export async function getSongById(id) {
  await delay(80);
  return songs.find((s) => s.id.toString() === id.toString()) || null;
}

export async function getTopSongs(limit = 50) {
  await delay(120);
  return [...songs].sort((a, b) => (b.plays || 0) - (a.plays || 0)).slice(0, limit);
}

export async function getAllPlaylists() {
  await delay(100);
  return playlists;
}

export async function getUserStats(userId = 1) {
  await delay(140);
  // Approximate hours listened and top artist from overall song plays
  const totalSeconds = songs.reduce((acc, s) => acc + (s.duration || 0) * (s.plays || 0), 0);
  const hoursListened = Math.max(1, Math.round(totalSeconds / 3600 / 1000));

  const playsByArtist = songs.reduce((acc, s) => {
    acc[s.artistId] = (acc[s.artistId] || 0) + (s.plays || 0);
    return acc;
  }, {});
  const topArtistId = Object.keys(playsByArtist).reduce((best, id) => (playsByArtist[id] > (playsByArtist[best] || 0) ? id : best), Object.keys(playsByArtist)[0]);
  const topArtist = artists.find((a) => a.id.toString() === topArtistId.toString())?.name || 'Unknown';

  return { hoursListened, topArtist, favoriteGenre: 'Chill' };
}

export async function getCommunityPosts() {
  await delay(120);
  return posts.map((p) => ({ ...p, author: users.find((u) => u.id === p.authorId) }));
}

export async function createPost({ title, excerpt, authorId = 1 }) {
  await delay(80);
  const newPost = { id: `post${Date.now()}`, title, excerpt, authorId, likes: 0, comments: 0, createdAt: new Date().toISOString() };
  posts.unshift(newPost);
  return newPost;
}

export async function getSongComments(songId) {
  await delay(80);
  return comments.filter((c) => c.songId.toString() === songId.toString()).map((c) => ({ ...c, user: users.find((u) => u.id === c.userId) }));
}

export async function postComment(songId, userId, text) {
  await delay(80);
  const newComment = { id: `cm${Date.now()}`, songId: Number(songId), userId, text, createdAt: new Date().toISOString() };
  comments.push(newComment);
  return getSongComments(songId);
}
