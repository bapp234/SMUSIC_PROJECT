import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export function useGuestGuard() {
  const { user } = useAuth();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const guardAction = (actionName = 'Thực hiện hành động này') => {
    if (!user) {
      setToastMessage(`${actionName} yêu cầu đăng nhập`);
      setShowToast(true);
      return false;
    }
    return true;
  };

  const closeToast = () => setShowToast(false);

  return {
    user,
    guardAction,
    showToast,
    toastMessage,
    closeToast,
  };
}
