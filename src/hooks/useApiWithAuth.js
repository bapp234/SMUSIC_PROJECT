import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function useApiWithAuth() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleApiError = (error) => {
    if (error?.is401) {
      logout();
      navigate('/auth/login');
      return;
    }
    throw error;
  };

  return { handleApiError };
}
