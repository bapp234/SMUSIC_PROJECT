import React from 'react';

export default function ProgressBar({ isVisible = true, progress = 0 }) {
  if (!isVisible) return null;

  return (
    <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden mb-6">
      <div
        className="h-full bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-full transition-all duration-300"
        style={{
          width: `${Math.min(progress, 95)}%`,
          boxShadow: '0 0 10px rgba(192, 38, 211, 0.8)',
        }}
      />
    </div>
  );
}
