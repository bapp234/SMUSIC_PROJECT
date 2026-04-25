import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMessageCircle, FiImage, FiSmile, FiSearch } from 'react-icons/fi';
import { useLoginRequired } from '../../hooks/useLoginRequired.jsx';
import { communityApi } from '../../api/communityApi.js';
import PostItem from '../../entities/post/ui/PostItem.jsx';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'Discussion', label: 'Discussion' },
  { id: 'FindBand', label: 'Find Band' },
  { id: 'ReviewMusic', label: 'Review Music' },
  { id: 'AskQuestions', label: 'Ask Questions' }
];

export default function CommunityFeedPage() {
  const navigate = useNavigate();
  const { user, checkAuth, setShowLoginModal, LoginModal } = useLoginRequired();
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);
  const [searchResult, setSearchResult] = useState({ users: [], posts: [] });
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTab, setCurrentTab] = useState('all');
  const [composerOpen, setComposerOpen] = useState(false);
  const [composerText, setComposerText] = useState('');
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hiddenPosts, setHiddenPosts] = useState(new Set());
  const [followedUsers, setFollowedUsers] = useState(new Set());
  const [reportReason, setReportReason] = useState('');
  const [customReportReason, setCustomReportReason] = useState('');
  const [reportModalData, setReportModalData] = useState(null);
  const [sharingPost, setSharingPost] = useState(null);
  const [shareCaption, setShareCaption] = useState('');
  const userName = user?.fullName || user?.FullName || 'You';
  const userId = user?.id || user?.UserId;

  const isUnauthorizedError = (error) => error?.response?.status === 401;

  const promptLogin = () => {
    setShowLoginModal(true);
  };

  const loadFeed = useCallback(async (tab = currentTab) => {
    const res = await communityApi.getFeed(tab, 1, 20);
    setSearchResult({ users: [], posts: [] });
    setPosts(res.data || []);
  }, [currentTab]);

  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      setLoading(true);

      try {
        if (searchQuery.trim()) {
          const res = await communityApi.search(searchQuery);
          setSearchResult({
            users: res.users || [],
            posts: res.posts || []
          });
          setPosts(res.posts || []);
        } else {
          await loadFeed(currentTab);
        }
      } catch (error) {
        console.error('Failed to load community posts:', error);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery, currentTab, loadFeed]);

  useEffect(() => {
    const handleClickOutside = () => setActiveDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleFollow = async (authorId) => {
    if (!checkAuth()) return;

    try {
      const res = await communityApi.toggleFollow(authorId);
      setFollowedUsers((prev) => {
        const next = new Set(prev);
        if (res?.isFollowing) next.add(authorId);
        else next.delete(authorId);
        return next;
      });
    } catch (error) {
      if (isUnauthorizedError(error)) {
        promptLogin();
        return;
      }
      console.error('Failed to toggle follow:', error);
    }
  };

  const handleHidePost = async (postId) => {
    try {
      await communityApi.hidePost(postId);
      setHiddenPosts((prev) => new Set(prev).add(postId));
    } catch (error) {
      if (isUnauthorizedError(error)) {
        promptLogin();
        return;
      }
      console.error('Failed to hide post:', error);
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await communityApi.deletePost(postId);
      setPosts((prev) => prev.filter((post) => post.id !== postId));
    } catch (error) {
      if (isUnauthorizedError(error)) {
        promptLogin();
        return;
      }
      console.error('Failed to delete post:', error);
    }
  };

  const handleCreatePost = async () => {
    if (!checkAuth() || !composerText.trim()) return;

    try {
      await communityApi.createPost({
        title: '',
        content: composerText.trim(),
        tags: currentTab !== 'all' ? [currentTab] : []
      });
      setComposerText('');
      setComposerOpen(false);
      await loadFeed(currentTab);
    } catch (error) {
      if (isUnauthorizedError(error)) {
        promptLogin();
        return;
      }
      console.error('Failed to create post:', error);
    }
  };

  const submitReport = async () => {
    if (!reportModalData) return;
    if (!reportReason) return alert('Please select a reason.');
    if (reportReason === 'Other' && !customReportReason.trim()) {
      return alert('Please provide details for your report.');
    }

    try {
      await communityApi.submitReport({
        targetId: reportModalData.id,
        targetType: 'Post',
        reason: reportReason === 'Other' ? customReportReason.trim() : reportReason
      });
      alert('Thank you for reporting. Admins will review it shortly.');
      setReportModalData(null);
      setReportReason('');
      setCustomReportReason('');
    } catch (error) {
      if (isUnauthorizedError(error)) {
        promptLogin();
        return;
      }
      console.error('Failed to submit report:', error);
    }
  };

  const submitShare = async () => {
    if (!sharingPost) return;
    if (!checkAuth()) return;

    try {
      await communityApi.sharePost(sharingPost.id, shareCaption);
      setSharingPost(null);
      setShareCaption('');
      setSearchQuery('');
      await loadFeed(currentTab);
      alert('Đã chia sẻ thành công');
    } catch (error) {
      if (isUnauthorizedError(error)) {
        promptLogin();
        return;
      }
      console.error('Failed to share post:', error);
    }
  };

  return (
    <div className="p-4 sm:p-6 bg-[#0a0a0a] min-h-screen text-white relative">
      {LoginModal}

      {reportModalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#18181b] rounded-2xl border border-white/10 shadow-2xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold text-white mb-2">Report Post</h3>
            <p className="text-sm text-zinc-400 mb-4">
              We&apos;re sorry you had a bad experience. Please let us know the issue:
            </p>

            <div className="space-y-3 mb-6 max-h-[60vh] overflow-y-auto custom-scrollbar pr-1">
              {['Spam', 'Hate speech or incitement', 'Harassment or bullying', 'False information', 'Other'].map((reason) => (
                <div key={reason} className="flex flex-col gap-2">
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-white/5 hover:bg-white/5 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="report"
                      value={reason}
                      onChange={(e) => setReportReason(e.target.value)}
                      checked={reportReason === reason}
                      className="accent-pink-500 w-4 h-4"
                    />
                    <span className="text-sm text-zinc-200">{reason}</span>
                  </label>
                  {reason === 'Other' && reportReason === 'Other' && (
                    <div className="pl-8 animate-in fade-in slide-in-from-top-2 duration-200">
                      <textarea
                        autoFocus
                        rows={3}
                        placeholder="Please describe the issue in detail..."
                        value={customReportReason}
                        onChange={(e) => setCustomReportReason(e.target.value)}
                        className="w-full bg-[#09090b] border border-white/10 rounded-lg p-3 text-sm text-white placeholder-zinc-500 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none resize-none transition-all"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t border-white/10">
              <button
                onClick={() => {
                  setReportModalData(null);
                  setReportReason('');
                  setCustomReportReason('');
                }}
                className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={submitReport}
                className="px-4 py-2 rounded-xl text-sm font-bold bg-pink-600 hover:bg-pink-500 text-white shadow-lg"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}

      {sharingPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-[#121212] border border-white/10 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-start gap-4">
              <img
                src={user?.avatarUrl || '/default.png'}
                alt="avatar"
                onClick={() => navigate(`/artist/${userId}`)}
                className="w-10 h-10 rounded-full object-cover border border-white/5 bg-zinc-800 shrink-0 cursor-pointer hover:opacity-80"
              />
              <div className="flex-1">
                <div
                  onClick={() => navigate(`/artist/${userId}`)}
                  className="font-semibold text-white cursor-pointer hover:opacity-80"
                >
                  {userName}
                </div>
                <div className="text-xs text-zinc-500 mt-0.5">Share to your feed</div>
                <div className="mt-4">
                  <textarea
                    autoFocus
                    rows={4}
                    value={shareCaption}
                    onChange={(e) => setShareCaption(e.target.value)}
                    placeholder="What's on your mind?"
                    className="w-full resize-none bg-transparent text-white placeholder:text-zinc-500 outline-none text-[15px]"
                  />
                </div>
                <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="text-xs uppercase tracking-wider text-zinc-500 mb-2">Original post</div>
                  <div className="text-sm font-semibold text-white mb-1">{sharingPost.authorName}</div>
                  <div className="text-sm text-zinc-300 whitespace-pre-wrap line-clamp-4">
                    {sharingPost.content}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 border-t border-white/5 pt-3">
                  <div className="flex items-center gap-1 text-pink-400">
                    <button
                      onClick={() => alert('Chức năng đang được phát triển!')}
                      className="p-2 rounded-full hover:bg-pink-500/10 transition-colors"
                    >
                      <FiImage size={18} />
                    </button>
                    <button
                      onClick={() => alert('Chức năng đang được phát triển!')}
                      className="p-2 rounded-full hover:bg-pink-500/10 transition-colors"
                    >
                      <FiSmile size={18} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSharingPost(null);
                        setShareCaption('');
                      }}
                      className="px-4 py-1.5 rounded-full text-xs font-medium hover:bg-white/10"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={submitShare}
                      className="px-5 py-1.5 rounded-full bg-pink-600 hover:bg-pink-500 text-white text-sm font-bold"
                    >
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto">
        <div className="sticky top-0 z-30 bg-[#0a0a0a]/90 backdrop-blur-md pb-4 pt-2 mb-2 border-b border-white/5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1
              onClick={() => setSearchQuery('')}
              className="text-2xl font-bold tracking-tight cursor-pointer"
            >
              Community
            </h1>
            <div className="relative w-full sm:w-72">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Search users, posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#18181b] border border-white/10 rounded-full py-2 pl-10 pr-4 focus:border-pink-500 focus:outline-none text-sm transition-colors"
              />
            </div>
          </div>
        </div>

        {searchQuery && searchResult.users.length > 0 && (
          <div className="mb-6 p-4 bg-[#121212] rounded-2xl border border-pink-500/20">
            <h2 className="text-sm font-bold text-zinc-400 mb-3 uppercase tracking-wider">
              Mọi người
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {searchResult.users.map((u) => (
                <div key={u.userId} className="flex flex-col items-center shrink-0 w-20">
                  <img
                    src={u.avatarUrl || '/default.png'}
                    alt={u.fullName}
                    className="w-12 h-12 rounded-full border-2 border-pink-500"
                  />
                  <span className="text-[11px] mt-2 text-center truncate w-full">{u.fullName}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex overflow-x-auto gap-3 pb-4 mb-6 scrollbar-hide">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                currentTab === tab.id
                  ? 'bg-pink-600 text-white shadow-md shadow-pink-500/20'
                  : 'bg-[#18181b] text-zinc-400 hover:bg-[#27272a] hover:text-zinc-200 border border-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-[#121212] border border-white/10 rounded-2xl p-5 mb-6 shadow-xl">
          {!user ? (
            <div className="flex flex-col items-center justify-center py-4 text-center">
              <div className="w-12 h-12 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500 mb-3">
                <FiMessageCircle size={24} />
              </div>
              <h3 className="font-semibold mb-1">Log in to join the discussion?</h3>
              <p className="text-xs text-zinc-400 mb-4">
                Share music and connect with thousands of others.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="px-6 py-2 bg-pink-600 text-white text-sm font-bold rounded-full hover:bg-pink-500 transition-colors shadow-[0_0_15px_rgba(219,39,119,0.3)]"
                >
                  Log In
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-4">
              <img
                src={user.avatarUrl || '/default.png'}
                alt="avatar"
                onClick={() => navigate(`/artist/${userId}`)}
                className="w-10 h-10 rounded-full object-cover border border-white/5 bg-zinc-800 shrink-0 cursor-pointer hover:opacity-80"
              />
              <div className="flex-1">
                {!composerOpen ? (
                  <div
                    onClick={() => setComposerOpen(true)}
                    className="bg-black/30 border border-white/5 hover:border-white/20 rounded-full px-5 py-2.5 cursor-text text-zinc-500 text-sm transition-colors"
                  >
                    {`What's on your mind, ${userName}?`}
                  </div>
                ) : (
                  <div className="animate-in fade-in duration-200">
                    <textarea
                      autoFocus
                      rows={3}
                      value={composerText}
                      onChange={(e) => setComposerText(e.target.value)}
                      placeholder="Share your thoughts..."
                      className="w-full resize-none bg-transparent text-white placeholder:text-zinc-500 outline-none text-[15px] mb-2"
                    />
                    <div className="flex items-center justify-between mt-2 border-t border-white/5 pt-3">
                      <div className="flex items-center gap-1 text-pink-400">
                        <button
                          onClick={() => alert('Chức năng đang được phát triển!')}
                          className="p-2 rounded-full hover:bg-pink-500/10 transition-colors"
                        >
                          <FiImage size={18} />
                        </button>
                        <button
                          onClick={() => alert('Chức năng đang được phát triển!')}
                          className="p-2 rounded-full hover:bg-pink-500/10 transition-colors"
                        >
                          <FiSmile size={18} />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setComposerOpen(false)}
                          className="px-4 py-1.5 rounded-full text-xs font-medium hover:bg-white/10"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleCreatePost}
                          disabled={!composerText.trim()}
                          className="px-5 py-1.5 rounded-full bg-pink-600 hover:bg-pink-500 text-white text-sm font-bold disabled:opacity-50"
                        >
                          Post
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {loading ? (
          <div className="text-white p-8 flex justify-center">
            <div className="animate-spin w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="space-y-4">
            {posts.length === 0 ? (
              <div className="text-center text-zinc-500 py-10 bg-[#121212] rounded-2xl border border-white/5">
                There are no posts here.
              </div>
            ) : (
              posts
                .filter((p) => !hiddenPosts.has(p.id))
                .map((p) => (
                  <PostItem
                    key={p.id}
                    p={p}
                    user={user}
                    isFollowing={followedUsers.has(p.authorId)}
                    handleFollow={handleFollow}
                    activeDropdown={activeDropdown}
                    setActiveDropdown={setActiveDropdown}
                    handleHidePost={handleHidePost}
                    setReportModalData={setReportModalData}
                    handleDeletePost={handleDeletePost}
                    onOpenShare={setSharingPost}
                    setShowLoginModal={setShowLoginModal}
                  />
                ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
