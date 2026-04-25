import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authApi } from 'src/api/authApi';
import AuthLayout from 'src/components/auth/AuthLayout';

export default function ResetPassword() {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [otpCode, setOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    if (!email.trim()) {
      setError('Vui lòng nhập email');
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Email không hợp lệ');
      return false;
    }

    if (!otpCode.trim()) {
      setError('Vui lòng nhập mã OTP');
      return false;
    }

    if (!/^\d{6}$/.test(otpCode.trim())) {
      setError('Mã OTP phải là 6 chữ số');
      return false;
    }

    if (!newPassword) {
      setError('Vui lòng nhập mật khẩu mới');
      return false;
    }

    if (newPassword.length < 8) {
      setError('Mật khẩu phải có ít nhất 8 ký tự');
      return false;
    }

    if (newPassword !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    const result = await authApi.resetPassword({
      email: email.trim(),
      otpCode: otpCode.trim(),
      newPassword
    });
    setIsLoading(false);

    if (result.success) {
      alert('Mật khẩu đã được đặt lại thành công! Vui lòng đăng nhập lại.');
      navigate('/auth/login');
    } else {
      setError(result.message);
    }
  };

  return (
    <AuthLayout>
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-light text-white mb-2">Đặt Lại Mật Khẩu</h1>
        <p className="text-gray-400">Hoàn thành quá trình xác minh</p>
      </div>

      {/* Step Indicator */}
      <div className="mb-6 p-6 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-lg border border-pink-500/20">
        <div className="flex items-stretch justify-center space-x-0">
          {/* Step 1 */}
          <div className="flex-1 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-white/20 text-gray-300 flex items-center justify-center font-bold text-sm mb-2">1</div>
            <span className="text-xs text-gray-400 text-center">Nhập Email</span>
          </div>

          {/* Connector 1 */}
          <div className="flex items-center px-3">
            <div className="h-0.5 w-12 bg-gradient-to-r from-white/10 to-white/10 rounded"></div>
          </div>

          {/* Step 2 */}
          <div className="flex-1 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center font-bold text-sm mb-2">2</div>
            <span className="text-xs text-gray-300 text-center">Xác Nhận OTP</span>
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
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500 text-sm"
            placeholder="your@email.com"
            autoFocus
          />
          <p className="text-xs text-gray-400 mt-1">Email bạn đã sử dụng tại bước quên mật khẩu</p>
        </div>

        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Mã OTP (6 Chữ Số)</label>
          <input
            type="text"
            value={otpCode}
            onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white tracking-widest text-center text-2xl"
            placeholder="000000"
            maxLength="6"
          />
          <p className="text-xs text-gray-400 mt-1">Mã OTP được gửi đến email của bạn</p>
        </div>

        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Mật Khẩu Mới</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500 text-sm"
            placeholder="Ít nhất 8 ký tự"
          />
          <p className="text-xs text-gray-400 mt-1">Sử dụng chữ hoa, số, ký tự đặc biệt để mật khẩu mạnh</p>
        </div>

        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Xác Nhận Mật Khẩu</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500 text-sm"
            placeholder="Nhập lại mật khẩu mới"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 rounded-lg font-semibold transition mt-6 bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-700 hover:to-pink-600 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white"
        >
          {isLoading ? '⏳ Đang xử lý...' : '✅ Đặt Lại Mật Khẩu'}
        </button>
      </form>

      {/* Info Box */}
      <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
        <p className="text-sm text-green-300">
          <span className="font-semibold">🔒 Bảo mật:</span> Mật khẩu được mã hóa và lưu trữ an toàn.
        </p>
      </div>

      {/* Footer Links */}
      <div className="mt-6 text-center space-y-2">
        <Link to="/auth/forgot" className="block text-sm text-gray-400 hover:text-pink-500 transition">
          📧 Chưa nhận được mã OTP? Gửi lại
        </Link>
        <Link to="/auth/login" className="block text-sm text-gray-400 hover:text-pink-500 transition">
          ← Quay lại đăng nhập
        </Link>
      </div>
    </AuthLayout>
  );
}
