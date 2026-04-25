import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from 'src/api/authApi';
import AuthLayout from 'src/components/auth/AuthLayout';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Vui lòng nhập email');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Email không hợp lệ');
      return;
    }

    setIsLoading(true);
    const result = await authApi.forgotPassword(email.trim());
    setIsLoading(false);

    if (result.success) {
      alert(result.message);
      navigate('/auth/reset', { state: { email: email.trim() } });
    } else {
      setError(result.message);
    }
  };

  return (
    <AuthLayout>
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-light text-white mb-2">Quên Mật Khẩu</h1>
      </div>

      {/* Step Indicator */}
      <div className="mb-6 p-6 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-lg border border-pink-500/20">
        <div className="flex items-stretch justify-center space-x-0">
          {/* Step 1 */}
          <div className="flex-1 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center font-bold text-sm mb-2">1</div>
            <span className="text-xs text-gray-300 text-center">Nhập Email</span>
          </div>

          {/* Connector 1 */}
          <div className="flex items-center px-3">
            <div className="h-0.5 w-12 bg-gradient-to-r from-pink-500/20 to-white/10 rounded"></div>
          </div>

          {/* Step 2 */}
          <div className="flex-1 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-white/20 text-gray-300 flex items-center justify-center font-bold text-sm mb-2">2</div>
            <span className="text-xs text-gray-400 text-center">Xác Nhận OTP</span>
          </div>

          {/* Connector 2 */}
          <div className="flex items-center px-3">
            <div className="h-0.5 w-12 bg-gradient-to-r from-white/10 to-white/10 rounded"></div>
          </div>

          {/* Step 3 */}
          <div className="flex-1 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-white/20 text-gray-300 flex items-center justify-center font-bold text-sm mb-2">3</div>
            <span className="text-xs text-gray-400 text-center">Đặt Lại Mật Khẩu</span>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
          <p className="text-sm text-center text-red-400">{error}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Nhập Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500"
            placeholder="your@email.com"
            autoFocus
          />
          <p className="text-xs text-gray-400 mt-2 text-center">Email phải trùng với tài khoản của bạn trong hệ thống</p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 rounded-lg font-semibold transition mt-6 bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-700 hover:to-pink-600 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white"
        >
          {isLoading ? 'Đang gửi...' : ' Gửi Yêu Cầu'}
        </button>
      </form>

     

      {/* Footer Links */}
      <div className="mt-6 text-center space-y-2">
        <Link to="/auth/login" className="block text-sm text-gray-400 hover:text-pink-500 transition">
           Quay lại đăng nhập
        </Link>
        <div className="text-sm text-gray-400">
          Chưa có tài khoản? {' '}
          <Link to="/auth/register" className="text-pink-500 hover:text-pink-400 font-semibold transition">
            Đăng ký
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
