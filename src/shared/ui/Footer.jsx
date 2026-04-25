import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-transparent mt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-xs text-gray-500">© {new Date().getFullYear()} Music Site</div>
    </footer>
  );
}
