import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../api/authApi';
import logo from '../../assets/logo_main.png';
import homeIcon from '../../assets/icon/home.svg';
import libraryIcon from '../../assets/icon/library.svg';
import uploadIcon from '../../assets/icon/upload.svg';
import settingIcon from '../../assets/icon/settings.svg';
import { FiBell } from 'react-icons/fi';
import { FiChevronRight, FiGlobe, FiHelpCircle, FiMessageSquare, FiLogOut, FiUser } from 'react-icons/fi';

export default function Header() {
  const [searchValue, setSearchValue] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const userDropdownRef = useRef(null);
  const userButtonRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout: logoutContext } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);

  const handleLogout = async () => {
    setShowUserMenu(false);
    setShowSettings(false);
    await authApi.logout();
    logoutContext();
    navigate('/auth/login', { replace: true });
  };

  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target) && buttonRef.current && !buttonRef.current.contains(e.target)) {
        setShowSettings(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(e.target) && userButtonRef.current && !userButtonRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header className="w-full h-16 shrink-0 backdrop-blur-md bg-[#0a0a0a]/60 border-b border-gray-700/20 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16">

          {/* Logo & Main Nav */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="Logo" className="h-10 w-auto" />
            </Link>
              <Link to="/" className="hidden sm:flex items-center gap-2 p-2 rounded-full hover:bg-gray-800/10 text-white group" aria-label="Home">
              <img src={homeIcon} alt="Home" className="w-5 h-5 transition-transform duration-200 transform group-hover:scale-110" />
              <span className="hidden md:inline">Home</span>
            </Link>
              <Link to="/library" className="hidden sm:flex items-center gap-2 p-2 rounded-full hover:bg-gray-800/10 text-white group" aria-label="Library">
              <img src={libraryIcon} alt="Library" className="w-5 h-5 transition-transform duration-200 transform group-hover:scale-110" />
              <span className="hidden md:inline">Library</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex-1 mx-6 max-w-xl">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                <svg className="w-5 h-5 text-gray-400 transition-colors duration-200 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" />
                </svg>
              </div>
              <input
                type="search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchValue.trim()) {
                    navigate(`/search?q=${encodeURIComponent(searchValue.trim())}`);
                  }
                }}
                placeholder="Search for songs, artists, albums..."
                className="w-full bg-gray-800/10 text-white placeholder-gray-400 rounded-full py-2 pl-10 pr-10 border border-gray-600/30 focus:border-primary focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
              />
              {searchValue && (
                <button
                  onClick={() => setSearchValue('')}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-4">
            <Link to="/premium" className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-300 text-black text-sm font-medium shadow-[0_8px_24px_rgba(255,189,53,0.14)] hover:shadow-[0_10px_30px_rgba(255,189,53,0.2)] transform hover:scale-105 transition">
              <span className="hidden md:inline">Premium</span>
            </Link>
            <Link to="/upload" className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-800/10 text-white" aria-label="Upload">
              <img src={uploadIcon} alt="Upload" className="w-5 h-5 transition-transform duration-200 transform hover:scale-110" />
              <span className="hidden md:inline">Upload</span>
            </Link>

           {/* Settings Dropdown */}
            <div className="relative">
              <button
                ref={buttonRef}
                onClick={() => setShowSettings((s) => !s)}
                className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-800/10 text-white group"
                aria-haspopup="true"
                aria-expanded={showSettings}
              >
                <img src={settingIcon} alt="Settings" className="w-5 h-5 transition-transform duration-200 transform group-hover:scale-110" />
                <span className="hidden md:inline">Settings</span>
              </button>

              <div
                ref={dropdownRef}
                className={`absolute right-0 mt-2 w-56 bg-[#1a1a1a] border border-gray-700/20 rounded-xl shadow-2xl transform origin-top-right transition-all duration-150 z-50 ${showSettings ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}
              >
                <div className="p-4 space-y-3">
                  <div className="text-xs text-gray-400 uppercase font-semibold">Settings</div>

                  <button className="w-full text-left px-3 py-2 rounded text-white hover:bg-pink-500/10 hover:text-pink-400 transition-colors text-sm">
                    <FiGlobe className="inline mr-2 w-4 h-4" /> Language
                  </button>
                  <button className="w-full text-left px-3 py-2 rounded text-white hover:bg-pink-500/10 hover:text-pink-400 transition-colors text-sm">
                    <FiHelpCircle className="inline mr-2 w-4 h-4" /> Help
                  </button>
                </div>
              </div>
            </div>

  <div className="flex items-center gap-4">
    
    {/* Nút Chuông Thông Báo */}
    <div className="relative">
      <button 
        onClick={() => setShowNotifications(!showNotifications)}
        className="relative p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
      >
        <FiBell size={20} />
        {/* Chấm đỏ nếu có thông báo */}
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#0a0a0a]"></span>
        )}
      </button>

      {/* Box Dropdown Thông Báo */}
      {showNotifications && (
        <div className="absolute right-0 top-12 w-80 bg-[#18181b] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
          <div className="p-4 border-b border-white/5 flex justify-between items-center">
            <h3 className="font-bold text-white">Thông báo</h3>
            <button className="text-xs text-pink-400 hover:text-pink-300">Đánh dấu đã đọc</button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {/* Lặp danh sách thông báo ở đây */}
            <div className="p-4 border-b border-white/5 hover:bg-white/5 cursor-pointer flex gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">🔔</div>
              <div>
                <p className="text-sm text-zinc-200"><strong className="text-white">Admin</strong> đã duyệt bài viết của bạn.</p>
                <span className="text-xs text-zinc-500">10 phút trước</span>
              </div>
            </div>
            <div className="p-4 border-b border-white/5 hover:bg-white/5 cursor-pointer flex gap-3">
              <div className="w-8 h-8 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">♥</div>
              <div>
                <p className="text-sm text-zinc-200"><strong className="text-white">Alice</strong> đã yêu thích bài viết của bạn.</p>
                <span className="text-xs text-zinc-500">1 giờ trước</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>

    {/* Nút Avatar User cũ của Bắp... */}
  </div>
            {/* User Profile Menu */}
            {user ? (
              <div className="relative">
                <button
                  ref={userButtonRef}
                  onClick={() => setShowUserMenu((s) => !s)}
                  className="relative w-10 h-10 rounded-full overflow-hidden hover:ring-2 hover:ring-pink-500/50 transition-all hover:scale-110"
                  aria-haspopup="true"
                  aria-expanded={showUserMenu}
                  title={user.username || 'User'}
                >
                  {!avatarError && user.picture ? (
                    <img
                      src={user.picture}
                      alt={user.username}
                      className="w-full h-full object-cover"
                      onError={() => setAvatarError(true)}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{user.username?.charAt(0).toUpperCase() || 'U'}</span>
                    </div>
                  )}
                </button>

                <div
                  ref={userDropdownRef}
                  className={`absolute right-0 mt-2 w-64 bg-[#1a1a1a]/95 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl transform origin-top-right transition-all duration-150 z-[9999] ${
                    showUserMenu ? 'opacity-100 scale-100 visible pointer-events-auto' : 'opacity-0 scale-95 invisible pointer-events-none'
                  }`}
                >
                  <div className="p-4 space-y-4">
                    <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                        {!avatarError && user.picture ? (
                          <img
                            src={user.picture}
                            alt={user.username}
                            className="w-full h-full object-cover"
                            onError={() => setAvatarError(true)}
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                            <span className="text-white font-bold">{user.username?.charAt(0).toUpperCase() || 'U'}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-white truncate">{user.username || 'User'}</div>
                        <div className="text-xs text-gray-400 truncate">{user.email || 'user@example.com'}</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded-lg text-red-400 hover:bg-red-400/10 hover:text-red-300 flex items-center gap-2 transition-colors cursor-pointer outline-none text-sm font-medium"
                    >
                      <FiLogOut className="w-4 h-4" />
                      Đăng xuất
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/auth/login" className="px-4 py-2 rounded-full bg-primary text-black hover:bg-primary/90 transition-colors text-sm font-medium">
                  Login
                </Link>
                <Link to="/auth/register" className="px-4 py-2 rounded-full text-white bg-gray-700/30 hover:bg-gray-700/50 transition-colors text-sm font-medium">
                  Sign
                </Link>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
