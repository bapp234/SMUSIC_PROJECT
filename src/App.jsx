import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './widgets/layout/MainLayout';
import MainContent from './widgets/layout/MainContent';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/admin/ProtectedRoute';
import UserProtectedRoute from './components/UserProtectedRoute';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import Users from './pages/admin/Users';
import Settings from './pages/admin/Settings';
import Music from './pages/admin/Music';
import Uploads from './pages/admin/Uploads';
import Genres from './pages/admin/Genres';
import Playlists from './pages/admin/Playlists';
import CommunityPosts from './pages/admin/CommunityPosts';
import Comments from './pages/admin/Comments';
import Reports from './pages/admin/Reports';
import Announcements from './pages/admin/Announcements';
import ContentPage from './pages/admin/Content';
import ModerationPage from './pages/admin/Moderation';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPage from './pages/auth/ForgotPasswordPage';
import ResetPage from './pages/auth/ResetPasswordPage';

// Public pages
import SearchResults from './pages/search/SearchResultsPage';
import PlaylistDetail from './pages/playlists/PlaylistDetailPage';
import ArtistProfile from './pages/profile/ArtistProfilePage';
import MyLibrary from './pages/library/MyLibraryPage';
import AllPlaylists from './pages/playlists/AllPlaylistsPage';
import PersonalDashboard from './pages/profile/PersonalDashboardPage';
import SongDetail from './pages/tracks/SongDetailPage';
import Premium from './pages/premium/PremiumPage';
import Upload from './pages/upload/UploadPage';
import AlbumDetail from './pages/albums/AlbumDetailPage';
import NewReleasesPage from './pages/tracks/NewReleasesPage';
import TrendingPage from './pages/tracks/TrendingPage';
import AlbumsPage from './pages/albums/AlbumsPage';
import ChartsPage from './pages/charts/ChartsPage';

// Contexts & Styles
import './App.css';
import { AudioProvider } from './context/AudioContext';
import { AuthProvider } from './context/AuthContext';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { config } from './config';
import CommunityFeedPage from './pages/community/CommunityFeedPage';

function App() {
  return (
    <GoogleOAuthProvider clientId={config.googleClientId}>
      <AuthProvider>
        <AudioProvider>
          <Router>
          <Routes>
            {/* ----------------- ADMIN ROUTES ----------------- */}
            <Route path="/admin/*" element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "MUSIC_ADMIN", "COMMUNITY_ADMIN"]}><AdminDashboard /></ProtectedRoute>} />
              <Route path="users" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN"]}><Users /></ProtectedRoute>} />
              <Route path="settings" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN"]}><Settings /></ProtectedRoute>} />
              <Route path="music" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "MUSIC_ADMIN"]}><Music /></ProtectedRoute>} />
              <Route path="uploads" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "MUSIC_ADMIN"]}><Uploads /></ProtectedRoute>} />
              <Route path="genres" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "MUSIC_ADMIN"]}><Genres /></ProtectedRoute>} />
              <Route path="playlists" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "MUSIC_ADMIN"]}><Playlists /></ProtectedRoute>} />
              <Route path="community-posts" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "COMMUNITY_ADMIN"]}><CommunityPosts /></ProtectedRoute>} />
              <Route path="comments" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "COMMUNITY_ADMIN"]}><Comments /></ProtectedRoute>} />
              <Route path="reports" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "COMMUNITY_ADMIN"]}><Reports /></ProtectedRoute>} />
              <Route path="announcements" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "COMMUNITY_ADMIN"]}><Announcements /></ProtectedRoute>} />
              <Route path="content" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "MUSIC_ADMIN"]}><ContentPage /></ProtectedRoute>} />
              <Route path="moderation" element={<ProtectedRoute allowedRoles={["SUPER_ADMIN", "COMMUNITY_ADMIN"]}><ModerationPage /></ProtectedRoute>} />
            </Route>

            {/* ----------------- STANDALONE ROUTES (NO SIDEBAR/HEADER) ----------------- */}
            <Route path="/login" element={<Navigate to="/auth/login" replace />} />
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/register" element={<RegisterPage />} />
            <Route path="/auth/forgot" element={<ForgotPage />} />
            <Route path="/auth/reset" element={<ResetPage />} />
            {/* PUBLIC APP ROUTES (WITH SIDEBAR & HEADER) */}
            <Route path="/*" element={<MainLayout />}>
              <Route index element={<MainContent />} />
              <Route path="home" element={<MainContent />} />
              <Route path="new-releases" element={<NewReleasesPage />} />
              <Route path="trending" element={<TrendingPage />} />
              <Route path="albums" element={<AlbumsPage />} />
              <Route path="search" element={<SearchResults />} />
              <Route path="playlist/:id" element={<PlaylistDetail />} />
              <Route path="album/:id" element={<AlbumDetail />} />
              <Route path="artist/:id" element={<ArtistProfile />} />
              <Route path="library" element={<UserProtectedRoute><MyLibrary /></UserProtectedRoute>} />
              <Route path="profile" element={<Navigate to="/auth/login" replace />} />
              <Route path="premium" element={<Premium />} />
              <Route path="upload" element={<UserProtectedRoute><Upload /></UserProtectedRoute>} />
              <Route path="top" element={<ChartsPage />} />
              <Route path="playlists" element={<UserProtectedRoute><AllPlaylists /></UserProtectedRoute>} />
              <Route path="dashboard" element={<UserProtectedRoute><PersonalDashboard /></UserProtectedRoute>} />
              <Route path="community" element={<CommunityFeedPage />} />
              <Route path="song/:id" element={<SongDetail />} />
            </Route>
          </Routes>
        </Router>
      </AudioProvider>
    </AuthProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
