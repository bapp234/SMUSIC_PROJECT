import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackApi } from '../../api/trackApi';
import { genreApi } from '../../api/genreApi';
import { useAudio } from '../../context/AudioContext';
import ChartFilter from '../../features/charts/filter/ui/ChartFilter';
import PodiumItem from '../../features/charts/ranking/ui/PodiumItem';
import ChartTrackItem from '../../features/charts/ranking/ui/ChartTrackItem';

export default function ChartsPage() {
  const navigate = useNavigate();
  const { playQueue } = useAudio();

  const [timeFrame, setTimeFrame] = useState('month');
  const [region, setRegion] = useState('all');
  const [genreId, setGenreId] = useState(null);

  const [tracks, setTracks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await genreApi.getAll();
        setGenres(response.data || response || []);
      } catch (err) {
        console.error('Error fetching genres:', err);
        setGenres([]);
      }
    };
    fetchGenres();
  }, []);

  useEffect(() => {
    const fetchChartTracks = async () => {
      try {
        setIsLoading(true);
        setHasError(false);

        const response = await trackApi.getChart({
          timeFrame,
          region,
          genreID: genreId,
        });

        const trackData = response.data || response || [];
        setTracks(Array.isArray(trackData) ? trackData : []);
      } catch (err) {
        console.error('Error fetching chart tracks:', err);
        setHasError(true);
        setTracks([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchChartTracks();
  }, [timeFrame, region, genreId]);

  const handlePlayTrack = async (track) => {
    try {
      await trackApi.playTrack?.(track.TrackId || track.id);
    } catch (err) {
      console.warn('Error logging play:', err);
    }

    playQueue(tracks, tracks.findIndex(t => (t.TrackId || t.id) === (track.TrackId || track.id)));
  };

  const topThree = tracks.slice(0, 3);
  const restTracks = tracks.slice(3);

  return (
    <div className="flex-1 h-[calc(100vh-8rem)] overflow-y-auto bg-[#121212]">
      <div className="px-4 md:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Bảng Xếp Hạng</h1>
            <p className="text-gray-400">Top bài hát được yêu thích nhất</p>
          </div>

          <ChartFilter
            timeFrame={timeFrame}
            onTimeFrameChange={setTimeFrame}
            region={region}
            onRegionChange={setRegion}
            genre={genreId}
            onGenreChange={setGenreId}
            genres={genres}
            isLoading={isLoading}
          />

          {isLoading ? (
            <div className="space-y-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={`skeleton-${i}`} className="h-20 bg-gray-800/50 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : hasError ? (
            <div className="flex flex-col items-center justify-center py-16">
              <svg className="w-16 h-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-white text-lg font-semibold mb-2">Không thể tải dữ liệu</p>
              <p className="text-gray-400 text-center mb-6">Vui lòng kiểm tra kết nối và thử lại</p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg font-semibold transition-colors"
              >
                Tải lại
              </button>
            </div>
          ) : tracks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <svg className="w-16 h-16 text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
              <p className="text-white text-lg font-semibold mb-2">Chưa có dữ liệu cho bộ lọc này</p>
              <p className="text-gray-400 text-center">Hãy thử thay đổi thời gian hoặc khu vực nhé!</p>
            </div>
          ) : (
            <div className="space-y-8">
              {topThree.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">🏆 Top 3</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {topThree.map((track, index) => (
                      <PodiumItem
                        key={track?.TrackId || track?.id || index}
                        track={track}
                        rank={index + 1}
                        onPlay={handlePlayTrack}
                      />
                    ))}
                  </div>
                </div>
              )}

              {restTracks.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-4">Danh sách đầy đủ</h2>
                  <div className="space-y-2">
                    {restTracks.map((track, index) => (
                      <ChartTrackItem
                        key={track?.TrackId || track?.id || index}
                        track={track}
                        rank={index + 4}
                        onPlay={handlePlayTrack}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
