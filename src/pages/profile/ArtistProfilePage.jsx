import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getArtistById } from '../../mock/api';

export default function ArtistProfile() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getArtistById(id)
      .then((res) => {
        if (!mounted) return;
        setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) return <div className="text-white p-8">Loading...</div>;
  if (!data) return <div className="text-gray-400">Artist not found</div>;

  const { artist, popularTracks, albums } = data;

  return (
    <div>
      <div className="flex items-center gap-6 mb-6">
        <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center text-3xl">{artist.name.charAt(0)}</div>
        <div>
          <h2 className="text-2xl font-bold">{artist.name}</h2>
          <div className="text-sm text-gray-400">{popularTracks.reduce((s, a) => s + (a.plays || 0), 0)} monthly listeners</div>
        </div>
      </div>

      <section className="mb-6 bg-white/5 p-4 rounded">
        <div className="text-sm text-gray-400 mb-2">Popular Tracks</div>
        <ul className="space-y-2">
          {popularTracks.map((t) => (
            <li key={t.id} className="p-2 bg-dark/80 rounded flex justify-between hover:bg-white/5 transition">
              <div>
                <div className="font-semibold">{t.title}</div>
                <div className="text-xs text-gray-400">{t.plays} plays</div>
              </div>
              <div className="text-xs text-gray-400">{Math.floor(t.duration / 60)}:{String(t.duration % 60).padStart(2, '0')}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white/5 p-4 rounded">
        <div className="text-sm text-gray-400 mb-2">Albums</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {albums.map((al) => (
            <div key={al.id} className="p-3 bg-dark/80 rounded hover:bg-white/5 transition">
              <div className="h-32 bg-white/10 rounded mb-2" />
              <div className="font-semibold">{al.title}</div>
              <div className="text-xs text-gray-400">{al.year}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
