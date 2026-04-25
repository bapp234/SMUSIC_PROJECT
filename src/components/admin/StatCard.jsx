import React from 'react';

export default function StatCard({ title, value, delta, isNegative }) {
  return (
    <div className="p-4 bg-white/5 rounded">
      <div className="text-sm text-gray-400">{title}</div>
      <div className="text-2xl font-bold mt-1">{value}</div>
      {delta && (
        <div className={`text-sm mt-1 ${isNegative ? 'text-red-400' : 'text-green-400'}`}>{delta}</div>
      )}
    </div>
  );
}
