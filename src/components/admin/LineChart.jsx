import React from 'react';

export default function LineChart({ data = [], labels = [] }) {
  const width = 220;
  const height = 72;
  const padding = 12;
  const n = data.length || 1;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((d, i) => {
      const x = (i / Math.max(n - 1, 1)) * (width - padding * 2) + padding;
      const y = height - padding - ((d - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-24">
        <defs>
          <linearGradient id="lc1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#f33a84" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f33a84" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="100%" height="100%" fill="none" />

        <polyline fill="none" stroke="#f33a84" strokeWidth="2" points={points} strokeLinecap="round" strokeLinejoin="round" />

        {labels && labels.length === data.length &&
          labels.map((lab, i) => {
            const x = (i / Math.max(n - 1, 1)) * (width - padding * 2) + padding;
            return (
              <text key={i} x={x} y={height - 2} textAnchor="middle" fontSize="10" fill="#9ca3af">
                {lab}
              </text>
            );
          })}
      </svg>
    </div>
  );
}
