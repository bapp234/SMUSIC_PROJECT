import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import UploadDashboard from '../../features/upload/dashboard/ui/UploadDashboard';

export default function UploadPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  React.useEffect(() => {
    if (!user) {
      navigate('/auth/login', { replace: true });
    }
  }, [navigate, user]);

  if (!user) {
    return null;
  }

  return (
    <div className="py-12 px-6">
      <div className="w-full max-w-6xl mx-auto">
        <UploadDashboard isModal={false} />
      </div>
    </div>
  );
}
