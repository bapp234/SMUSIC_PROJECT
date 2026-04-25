import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginRequiredModal({ isOpen, onClose, title = 'Yêu cầu đăng nhập' }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleOk = () => {
    navigate('/auth/login');
  };

  const handleClose = () => {
    onClose();
    navigate('/');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-lg p-6 max-w-sm w-full mx-4 border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
        <p className="text-gray-300 mb-6">
          Bạn cần đăng nhập để sử dụng tính năng này. Vui lòng đăng nhập hoặc tạo tài khoản mới.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={handleClose}
            className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-semibold transition-colors"
          >
            Đóng
          </button>
          <button
            onClick={handleOk}
            className="px-4 py-2 rounded-lg bg-primary hover:bg-orange-600 text-black font-semibold transition-colors"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
