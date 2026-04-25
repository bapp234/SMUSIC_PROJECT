import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import LoginRequiredModal from '../shared/ui/LoginRequiredModal';

export function useLoginRequired() {
  const { user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const checkAuth = (callback) => {
    if (!user) {
      setShowLoginModal(true);
      return false;
    }
    if (callback) {
      callback();
    }
    return true;
  };

  const LoginModal = (
    <LoginRequiredModal 
      isOpen={showLoginModal} 
      onClose={() => setShowLoginModal(false)} 
    />
  );

  return { user, checkAuth, showLoginModal, setShowLoginModal, LoginModal };
}
