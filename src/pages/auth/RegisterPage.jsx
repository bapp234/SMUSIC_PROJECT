import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from 'src/api/authApi';
import AuthLayout from 'src/components/auth/AuthLayout';

export default function Register() {
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !email.trim() || !password) {
      setError('Vui lòng điền đầy đủ: Username, Email và Password.');
      return;
    }

    if (password !== confirm) {
      setError('Mật khẩu không khớp.');
      return;
    }

    setIsSubmitting(true);
    
    const payload = {
      Username: username.trim(),
      Email: email.trim(),
      Password: password,
      FullName: fullName.trim() || undefined
    };

    const result = await authApi.register(payload);
    setIsSubmitting(false);

    if (result.success) {
      alert('Đăng ký thành công! Đang chuyển hướng đến trang đăng nhập...');
      setTimeout(() => navigate('/auth/login'), 1500);
    } else {
      setError(result.message);
    }
  };

  return (
    <AuthLayout>
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-light text-white mb-2">Tạo Tài Khoản</h1>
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
          <label className="text-sm text-gray-300 block mb-2 font-medium">Tên Tài Khoản</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500 text-sm"
            placeholder="6-20 ký tự"
            autoFocus
          />
        </div>

        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Họ Và Tên </label>
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500 text-sm"
            placeholder="Tên đầy đủ của bạn"
          />
        </div>

        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500 text-sm"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Mật Khẩu</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500 text-sm"
            placeholder="Ít nhất 8 ký tự"
          />
        </div>

        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Xác Nhận Mật Khẩu</label>
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500 text-sm"
            placeholder="Nhập lại mật khẩu"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 rounded-lg font-semibold transition mt-4 bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-700 hover:to-pink-600 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white"
        >
          {isSubmitting ? 'Đang tạo tài khoản...' : 'Đăng Ký'}
        </button>
      </form>

      {/* Footer */}
      <div className="mt-4 text-sm text-center text-gray-400">
        Đã có tài khoản? {' '}
        <Link to="/auth/login" className="text-pink-500 hover:text-pink-400 font-semibold transition">
          Đăng nhập
        </Link>
      </div>

     
      </AuthLayout>
  );
}
