import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { authApi } from 'src/api/authApi';
import { config } from 'src/config';
import AuthLayout from 'src/components/auth/AuthLayout';
import { useAuth } from 'src/context/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { loginAs, logout } = useAuth();

  useEffect(() => {
    if (!config.facebookAppId) return;

    window.fbAsyncInit = function() {
      FB.init({
        appId: config.facebookAppId,
        cookie: true,
        xfbml: true,
        version: 'v19.0'
      });
    };

    const script = document.createElement('script');
    script.async = true;
    script.defer = true;
    script.crossOrigin = 'anonymous';
    script.src = 'https://connect.facebook.net/en_US/sdk.js';
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handleGoogleLoginSuccess = async (credentialResponse) => {
    setError('');
    try {
      const token = credentialResponse?.credential;
      
      if (!token) {
        setError('Không thể lấy token Google. Vui lòng thử lại.');
        return;
      }

      const result = await authApi.socialLogin('Google', token);
      
      if (result.success) {
        if (result.role && result.user) {
          loginAs(result.role, result.user);
        }
        alert(`Chào mừng ${result.user?.username || 'người dùng'}! Đăng nhập qua Google thành công.`);
        navigate('/');
      } else {
        if (result.is401) {
          alert('Tài khoản Google không hợp lệ hoặc phiên làm việc hết hạn');
        } else {
          setError(result.message);
        }
      }
    } catch (err) {
      setError('Đã xảy ra lỗi trong quá trình đăng nhập. Vui lòng thử lại.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!username.trim() || !password) {
      setError('Vui lòng nhập tài khoản và mật khẩu');
      return;
    }

    setIsLoading(true);
    const result = await authApi.login(username.trim(), password);
    setIsLoading(false);
    if (result.success) {
        if (result.role && result.user) {
          loginAs(result.role, result.user);
        }
        alert(`Chào mừng ${result.user?.username || username.trim()} đã quay trở lại!`);
        navigate('/'); 
      } else {
        setError(result.message);
      }
  };

  const handleGuestLogin = () => {
    // Clear all auth data
    logout();
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    // Navigate to home
    navigate('/');
  };


  const handleFacebookLogin = () => {
    if (!window.FB) {
      setError('Facebook SDK não inicializado');
      return;
    }

    setError('');
    setIsLoading(true);

    FB.login((response) => {
      if (response.authResponse) {
        const accessToken = response.authResponse.accessToken;
        
        authApi.socialLogin('Facebook', accessToken).then((result) => {
          if (result.success) {
            if (result.role && result.user) {
              loginAs(result.role, result.user);
            }
            alert(`Chào mừng ${result.user?.username || 'người dùng'}! Đăng nhập qua Facebook thành công.`);
            navigate('/');
          } else {
            if (result.is401) {
              alert('Tài khoản Facebook không hợp lệ hoặc phiên làm việc hết hạn');
            } else {
              setError(result.message);
            }
          }
          setIsLoading(false);
        }).catch((err) => {
          setError('Đã xảy ra lỗi trong quá trình đăng nhập. Vui lòng thử lại.');
          setIsLoading(false);
        });
      } else {
        setError('Đã xảy ra lỗi khi kết nối với Facebook. Vui lòng thử lại.');
        setIsLoading(false);
      }
    }, { scope: 'public_profile,email' });
  };

  return (
    <AuthLayout>
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-light text-white mb-2">Đăng Nhập</h1>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
          <p className="text-sm text-center text-red-400">{error}</p>
        </div>
      )}

      <div className="space-y-3 mb-6">
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleLoginSuccess}
            onError={() => setError('Đã xảy ra lỗi khi kết nối với Google. Vui lòng thử lại.')}
            theme="dark"
            size="large"
          />
        </div>
        
        <button
          onClick={handleFacebookLogin}
          disabled={isLoading}
          className="w-full py-2.5 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition text-white flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          Đăng nhập với Facebook
        </button>
      </div>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-black text-gray-400">hoặc</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Tài Khoản</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500"
            placeholder="Tài khoản hoặc Email"
            autoFocus
          />
        </div>

        <div>
          <label className="text-sm text-gray-300 block mb-2 font-medium">Mật Khẩu</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition text-white placeholder-gray-500"
            placeholder="••••••••"
          />
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full py-2.5 rounded-lg font-semibold transition mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-700 hover:to-pink-600 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white"
        >
          {isLoading ? 'Đang đăng nhập...' : 'Đăng Nhập'}
        </button>

        <button 
          type="button"
          onClick={handleGuestLogin}
          className="w-full py-2.5 rounded-lg font-semibold transition mt-3 border border-purple-500/30 hover:border-purple-500/60 hover:bg-purple-500/5 text-purple-300 hover:text-purple-200"
        >
          Tiếp tục với tài khoản khách
        </button>
      </form>

      <div className="mt-6 space-y-3 text-center">
        <Link to="/auth/forgot" className="block text-sm text-gray-400 hover:text-pink-500 transition">
          Quên mật khẩu?
        </Link>
        <div className="text-sm text-gray-400">
          Chưa có tài khoản? {' '}
          <Link to="/auth/register" className="text-pink-500 hover:text-pink-400 font-semibold transition">
            Đăng ký ngay
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
