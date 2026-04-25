import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPlaylistById } from '../../mock/api';
import { artists as allArtists } from '../../mock/data';

export default function PlaylistDetail() {
  const { id } = useParams();
  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getPlaylistById(id)
      .then((pl) => {
        if (!mounted) return;
        setPlaylist(pl);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) return <div className="text-white p-8">Loading...</div>;
  if (!playlist) return <div className="text-gray-400">Playlist not found</div>;

  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="w-full lg:w-1/3 bg-gray-800/10 p-4 rounded flex items-center justify-center">
          {playlist.cover ? (
            <img src={playlist.cover} alt={playlist.title} className="w-56 h-56 object-cover rounded" />
            ) : (
            <div className="w-56 h-56 bg-gray-800/20 rounded" />
          )}
        </div>

        <div className="flex-1 p-4 bg-gray-800/10 rounded">
          <h2 className="text-2xl font-bold">{playlist.title}</h2>
          <div className="text-sm text-gray-400">By {playlist.creator} • {playlist.tracks.length} songs</div>
          <div className="mt-4">
            <button className="px-4 py-2 bg-primary text-black rounded">Play</button>
          </div>
        </div>
      </div>

        <div className="bg-gray-800/10 rounded p-4 overflow-auto">
        <table className="w-full text-left">
          <thead className="text-xs text-gray-400 uppercase">
            <tr>
              <th className="p-2">#</th>
              <th className="p-2">Title</th>
              <th className="p-2">Artist</th>
              <th className="p-2">Duration</th>
            </tr>
          </thead>
          <tbody>
            {playlist.tracks.map((t, i) => (
              <tr key={t.id} className="border-t border-gray-700/20 hover:bg-gray-800/10 transition">
                <td className="p-2">{i + 1}</td>
                <td className="p-2">{t.title}</td>
                <td className="p-2">{(allArtists.find((a) => a.id === t.artistId) || {}).name || 'Unknown'}</td>
                <td className="p-2">{Math.floor(t.duration / 60)}:{String(t.duration % 60).padStart(2, '0')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
