import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import LoginRequiredModal from '../shared/ui/LoginRequiredModal';

export default function UserProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-6 h-6 border-4 border-pink-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) {
    return <LoginRequiredModal isOpen={true} onClose={() => {}} />;
  }

  return children;
}
