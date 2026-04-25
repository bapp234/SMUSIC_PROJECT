import React from 'react';

export default function ChartFilter({ 
  timeFrame, 
  onTimeFrameChange, 
  region, 
  onRegionChange, 
  genre, 
  onGenreChange, 
  genres, 
  isLoading 
}) {
  const timeFrameOptions = [
    { value: 'day', label: 'Hôm nay' },
    { value: 'week', label: 'Tuần' },
    { value: 'month', label: 'Tháng' },
    { value: 'year', label: 'Năm' },
    { value: 'all', label: 'Tất cả' },
  ];

  const regionOptions = [
    { value: 'all', label: 'Toàn cầu' },
    { value: 'VN', label: 'Việt Nam' },
    { value: 'US', label: 'Mỹ' },
    { value: 'Asia', label: 'Châu Á' },
  ];

  return (
    <div className="space-y-4 mb-8">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-300 mb-2">Thời gian</label>
          <div className="flex flex-wrap gap-2">
            {timeFrameOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => onTimeFrameChange(option.value)}
                disabled={isLoading}
                className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                  timeFrame === option.value
                    ? 'bg-gradient-to-r from-pink-600 to-pink-500 text-white shadow-lg'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-300 mb-2">Khu vực</label>
          <select
            value={region}
            onChange={(e) => onRegionChange(e.target.value)}
            disabled={isLoading}
            className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-pink-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {regionOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-300 mb-2">Thể loại</label>
          <select
            value={genre || ''}
            onChange={(e) => onGenreChange(e.target.value || null)}
            disabled={isLoading}
            className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-pink-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">Tất cả thể loại</option>
            {genres.map((g) => (
              <option key={g.GenreId || g.id} value={g.GenreId || g.id}>
                {g.GenreName || g.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
