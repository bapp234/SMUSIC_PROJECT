import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Toast({ isOpen, message, type = 'info', onClose, showLoginBtn = false, duration = 3000 }) {
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!isOpen) return;
    
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [isOpen, onClose, duration]);

  if (!isOpen) return null;

  const typeStyles = {
    info: 'bg-blue-500/90 text-white',
    warning: 'bg-yellow-500/90 text-black',
    error: 'bg-red-500/90 text-white',
    success: 'bg-green-500/90 text-white',
  };

  return (
    <div className={`fixed bottom-6 right-6 max-w-sm rounded-lg p-4 shadow-lg backdrop-blur-sm ${typeStyles[type]} z-50 flex items-center justify-between gap-4 transition-all duration-300`}>
      <div className="flex items-center gap-3 flex-1">
        {type === 'info' && (
          <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        )}
        {type === 'error' && (
          <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        )}
        <span className="text-sm font-medium">{message}</span>
      </div>
      {showLoginBtn && (
        <button
          onClick={() => {
            navigate('/auth/login');
            onClose();
          }}
          className="flex-shrink-0 px-3 py-1 bg-white/20 hover:bg-white/30 rounded transition-colors text-xs font-semibold"
        >
          Login
        </button>
      )}
    </div>
  );
}
