import React from 'react';

export default function Section({ title, children, actionLabel, onAction }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        {actionLabel && onAction && (
          <button
            onClick={onAction}
            className="text-sm text-gray-400 hover:text-primary transition-colors"
          >
            {actionLabel}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}
