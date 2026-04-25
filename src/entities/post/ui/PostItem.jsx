import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiHeart,
  FiMessageCircle,
  FiShare2,
  FiMoreHorizontal,
  FiUserPlus,
  FiUserCheck,
  FiEyeOff,
  FiAlertTriangle,
  FiTrash2
} from 'react-icons/fi';
import { useInView } from 'react-intersection-observer';
import { communityApi } from '../../../api/communityApi.js';

function timeAgo(iso) {
  if (!iso) return '';
  const now = new Date();
  const then = new Date(iso);
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return 'Vừa xong';
  if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`;
  return `${Math.floor(diff / 86400)} ngày trước`;
}

export default function PostItem({
  p,
  user,
  isFollowing,
  handleFollow,
  activeDropdown,
  setActiveDropdown,
  handleHidePost,
  setReportModalData,
  handleDeletePost,
  onOpenShare,
  setShowLoginModal
}) {
  const navigate = useNavigate();
  const [viewCount, setViewCount] = useState(p.viewCount || 0);
  const [shareCount] = useState(p.shareCount || 0);
  const [showComments, setShowComments] = useState(false);
  const [isLiked, setIsLiked] = useState(p.isLiked || false);
  const [localLikeCount, setLocalLikeCount] = useState(p.likeCount || 0);
  const [localCommentCount, setLocalCommentCount] = useState(p.commentCount || 0);
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const hasViewedRef = useRef(false);
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  const isUnauthorizedError = (error) => error?.response?.status === 401;

  useEffect(() => {
    setIsLiked(p.isLiked || false);
    setLocalLikeCount(p.likeCount || 0);
  }, [p.isLiked, p.likeCount]);

  const getRankBadge = (exp) => {
    if (exp >= 1000) {
      return (
        <span className="text-xs bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded border border-yellow-500/50">
          Idol Giới Trẻ
        </span>
      );
    }
    if (exp >= 200) {
      return (
        <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded border border-purple-500/50">
          Nhạc Sĩ Ngầm
        </span>
      );
    }
    if (exp >= 50) {
      return (
        <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/50">
          Dân Chơi Nhạc
        </span>
      );
    }
    return (
      <span className="text-xs bg-gray-500/20 text-gray-400 px-2 py-0.5 rounded border border-gray-500/50">
        Tân Binh
      </span>
    );
  };

  const handleLikeClick = async () => {
    const previousLiked = isLiked;
    const previousCount = localLikeCount;
    const optimisticLiked = !previousLiked;
    const optimisticCount = optimisticLiked ? previousCount + 1 : Math.max(0, previousCount - 1);

    setIsLiked(optimisticLiked);
    setLocalLikeCount(optimisticCount);

    try {
      const res = await communityApi.toggleLike(p.id);
      if (typeof res?.isLiked === 'boolean') {
        setIsLiked(res.isLiked);
        if (typeof res?.newCount === 'number') {
          setLocalLikeCount(res.newCount);
        } else {
          setLocalLikeCount(res.isLiked ? previousCount + 1 : Math.max(0, previousCount - 1));
        }
        return;
      }
      if (typeof res?.newCount === 'number') {
        setLocalLikeCount(res.newCount);
        setIsLiked(optimisticLiked);
      }
    } catch (error) {
      setIsLiked(previousLiked);
      setLocalLikeCount(previousCount);

      if (isUnauthorizedError(error)) {
        setShowLoginModal?.(true);
        return;
      }

      alert('Không thể thực hiện tương tác này!');
    }
  };

  useEffect(() => {
    let timer;

    if (inView && !hasViewedRef.current) {
      timer = setTimeout(async () => {
        if (hasViewedRef.current) return;

        try {
          await communityApi.incrementView(p.id);
          setViewCount((prev) => prev + 1);
          hasViewedRef.current = true;
        } catch (error) {
          console.error(error);
        }
      }, 3000);
    }

    return () => clearTimeout(timer);
  }, [inView, p.id]);

  const toggleComments = async () => {
    const nextShow = !showComments;
    setShowComments(nextShow);

    if (!nextShow) return;

    setLoadingComments(true);
    try {
      const res = await communityApi.getComments(p.id);
      setComments(res?.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingComments(false);
    }
  };

  const submitComment = async () => {
    if (!commentText.trim()) return;

    try {
      const res = await communityApi.addComment(p.id, {
        content: commentText.trim(),
        parentId: null,
        replyToUserId: null
      });
      const newComment = res?.data || res;
      if (newComment) {
        setComments((prev) => [newComment, ...prev]);
        setLocalCommentCount((prev) => prev + 1);
      }
      setCommentText('');
    } catch (error) {
      if (isUnauthorizedError(error)) {
        setShowLoginModal?.(true);
        return;
      }
      console.error(error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await communityApi.deleteComment(commentId);
      setComments((prev) => prev.filter((comment) => comment.id !== commentId));
      setLocalCommentCount((prev) => Math.max(0, prev - 1));
    } catch (error) {
      if (isUnauthorizedError(error)) {
        setShowLoginModal?.(true);
        return;
      }
      console.error(error);
    }
  };

  const isMyPost = user && (user.id === p.authorId || user.userId === p.authorId);

  return (
    <article
      ref={ref}
      className="bg-[#121212] border border-white/5 rounded-2xl p-5 shadow-sm transition-colors hover:border-pink-500/20"
    >
      <div className="flex items-start gap-3 relative">
        <img
          src={p.authorAvatar}
          alt="author"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/artist/${p.authorId}`);
          }}
          className="w-10 h-10 rounded-full object-cover shrink-0 cursor-pointer transition-transform hover:scale-105"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h3
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/artist/${p.authorId}`);
                }}
                className="font-bold text-zinc-100 text-[15px] cursor-pointer transition-colors hover:text-pink-400 hover:underline"
              >
                {p.authorName}
              </h3>
              {getRankBadge(p.authorExp || 0)}

              {!isMyPost && (
                <>
                  <span className="text-zinc-600 text-xs">•</span>
                  <button
                    onClick={() => handleFollow(p.authorId)}
                    className={`text-xs font-bold ${isFollowing ? 'text-zinc-500' : 'text-pink-500 hover:text-pink-400'} transition-colors flex items-center gap-1`}
                  >
                    {isFollowing ? <><FiUserCheck /> Following</> : <><FiUserPlus /> Follow</>}
                  </button>
                </>
              )}
            </div>

            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveDropdown(activeDropdown === p.id ? null : p.id);
                }}
                className="text-zinc-500 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
              >
                <FiMoreHorizontal size={18} />
              </button>

              {activeDropdown === p.id && (
                <div
                  className="absolute right-0 top-8 w-48 bg-[#18181b] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-20 animate-in fade-in zoom-in-95 duration-100 py-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => {
                      handleHidePost(p.id);
                      setActiveDropdown(null);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <FiEyeOff /> Hide this post
                  </button>

                  {!isMyPost && (
                    <button
                      onClick={() => {
                        setReportModalData(p);
                        setActiveDropdown(null);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-yellow-500 hover:bg-yellow-500/10 transition-colors"
                    >
                      <FiAlertTriangle /> Report post
                    </button>
                  )}

                  <button
                    onClick={() => {
                      onOpenShare?.(p);
                      setActiveDropdown(null);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-emerald-400 hover:bg-emerald-500/10 transition-colors"
                  >
                    <FiShare2 /> Share post
                  </button>

                  {isMyPost && (
                    <button
                      onClick={() => {
                        handleDeletePost(p.id);
                        setActiveDropdown(null);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <FiTrash2 /> Delete post
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="text-xs text-zinc-500 -mt-1 mb-2 flex items-center gap-2">
            {timeAgo(p.createdAt)}
            {p.isPinned && <span className="text-pink-500 font-bold">Pinned</span>}
            <span className="text-zinc-600">|</span>
            <span>Views {viewCount}</span>
          </div>

          {p.tags && p.tags.length > 0 && (
            <div className="flex gap-2 mb-2">
              {p.tags.map((tag, idx) => (
                <span key={idx} className="text-[10px] text-pink-400 bg-pink-400/10 px-1.5 py-0.5 rounded">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <p className="text-[15px] text-zinc-200 leading-relaxed whitespace-pre-wrap">{p.content}</p>

          <div className="mt-4 flex items-center gap-8 border-t border-white/5 pt-3 text-zinc-400">
            <button
              onClick={handleLikeClick}
              className={`flex items-center gap-2 transition-colors ${isLiked ? 'text-pink-500' : 'hover:text-pink-400'}`}
            >
              {isLiked ? <FiHeart fill="currentColor" /> : <FiHeart />}
              <span className="text-sm font-medium">{localLikeCount}</span>
            </button>

            <button
              onClick={toggleComments}
              className="flex items-center gap-2 hover:text-blue-400 transition-colors"
            >
              <FiMessageCircle />
              <span className="text-sm font-medium">{localCommentCount}</span>
            </button>

            <button
              onClick={() => onOpenShare?.(p)}
              className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
            >
              <FiShare2 />
              <span className="text-sm font-medium">{shareCount}</span>
            </button>
          </div>

          {showComments && (
            <div className="mt-4 pt-4 border-t border-white/5">
              <div className="flex gap-3 mb-4">
                <textarea
                  rows={2}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Viết bình luận..."
                  className="flex-1 bg-[#18181b] rounded-xl p-3 text-sm outline-none border border-white/5 focus:border-pink-500 resize-none"
                />
                <button
                  onClick={submitComment}
                  disabled={!commentText.trim()}
                  className="self-end px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-sm font-semibold disabled:opacity-50"
                >
                  Gửi
                </button>
              </div>

              {loadingComments ? (
                <div className="text-sm text-zinc-500">Đang tải bình luận...</div>
              ) : comments.length === 0 ? (
                <div className="text-sm text-zinc-500">Chưa có bình luận nào</div>
              ) : (
                <div className="space-y-3">
                  {comments.map((comment) => {
                    const isMyComment =
                      user &&
                      (String(comment.authorId).toLowerCase() ===
                        String(user.id || user.UserId || '').toLowerCase());

                    return (
                      <div key={comment.id} className="flex gap-3">
                        <img
                          src={comment.authorAvatar || '/default.png'}
                          alt={comment.authorName}
                          className="w-9 h-9 rounded-full object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="bg-[#18181b] rounded-2xl px-4 py-3 border border-white/5 relative">
                            {isMyComment && (
                              <button
                                onClick={() => handleDeleteComment(comment.id)}
                                className="absolute top-3 right-3 text-zinc-500 hover:text-red-400 transition-colors"
                              >
                                <FiTrash2 size={14} />
                              </button>
                            )}
                            <div className="text-sm font-semibold text-white mb-1">{comment.authorName}</div>
                            <div className="text-sm text-zinc-300 whitespace-pre-wrap">{comment.content}</div>
                          </div>
                          <div className="text-xs text-zinc-500 mt-1 px-2">{timeAgo(comment.createdAt)}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
