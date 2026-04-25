import React, { useEffect, useState } from 'react';
import { getAllPlaylists } from '../../mock/api';
import { Link } from 'react-router-dom';

export default function AllPlaylists() {
  const [loading, setLoading] = useState(true);
  const [pls, setPls] = useState([]);

  useEffect(() => {
    let mounted = true;
    getAllPlaylists().then((res) => {
      if (!mounted) return;
      setPls(res);
      setLoading(false);
    });
    return () => (mounted = false);
  }, []);

  if (loading) return <div className="text-white p-8">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Playlists & Moods</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pls.map((p) => (
          <Link to={`/playlist/${p.id}`} key={p.id} className="block bg-white/5 rounded overflow-hidden hover:shadow-lg transition">
            <div className="h-40 bg-white/10 flex items-center justify-center">
              {p.cover ? <img src={p.cover} alt={p.title} className="w-full h-full object-cover" /> : <div className="text-gray-400">No Cover</div>}
            </div>
            <div className="p-3">
              <div className="font-semibold">{p.title}</div>
              <div className="text-xs text-gray-400">By {p.creator}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
