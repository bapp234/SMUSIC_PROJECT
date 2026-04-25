import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getSongById, getSongComments, postComment } from '../../mock/api';
import { artists as allArtists, users as allUsers } from '../../mock/data';
import { FiCamera, FiSmile, FiGift, FiHeart } from 'react-icons/fi';

function timeAgo(iso) {
  const now = new Date();
  const then = new Date(iso);
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return `${diff}s`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return `${Math.floor(diff / 86400)}d`;
}

export default function SongDetail() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [song, setSong] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const [visibleCount, setVisibleCount] = useState(5);
  const [showAllComments, setShowAllComments] = useState(false);
  const [replyOpen, setReplyOpen] = useState({});
  const [replyText, setReplyText] = useState({});
  const [commentLikes, setCommentLikes] = useState({});

  const currentUser = allUsers.find((u) => u.id === 1) || { id: 1, name: 'You', avatar: '/src/assets/poster/poster1.jpg' };

  useEffect(() => {
    let mounted = true;
    Promise.all([getSongById(id), getSongComments(id)]).then(([s, c]) => {
      if (!mounted) return;
      setSong(s);
      // normalize comments and ensure replies array exists
      setComments((c || []).map((cm) => ({ ...cm, replies: cm.replies || [] })));
      setLoading(false);
    });
    return () => (mounted = false);
  }, [id]);

  const postNewComment = async (commentText) => {
    if (!commentText || !commentText.trim()) return;
    const temp = { id: `tmp-${Date.now()}`, user: currentUser, text: commentText.trim(), createdAt: new Date().toISOString(), replies: [] };
    setComments((c) => [temp, ...c]);
    setText('');
    try {
      const updated = await postComment(id, currentUser.id, commentText.trim());
      setComments((updated || []).map((cm) => ({ ...cm, replies: cm.replies || [] })));
    } catch (err) {
      setComments((c) => c.filter((x) => x.id !== temp.id));
    }
  };

  const postReply = (parentId, rText) => {
    if (!rText || !rText.trim()) return;
    const temp = { id: `tmp-${Date.now()}`, user: currentUser, text: rText.trim(), createdAt: new Date().toISOString() };
    setComments((prev) => prev.map((c) => (c.id === parentId ? { ...c, replies: [...(c.replies || []), temp] } : c)));
    setReplyText((r) => ({ ...r, [parentId]: '' }));
    setReplyOpen((r) => ({ ...r, [parentId]: false }));
  };

  const handleMainKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      postNewComment(text);
    }
  };

  const handleReplyKeyDown = (e, parentId) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      postReply(parentId, replyText[parentId] || '');
    }
  };

  const toggleCommentLike = (cid) => {
    setCommentLikes((p) => ({ ...p, [cid]: !p[cid] }));
  };

  if (loading) return <div className="text-white p-8">Loading...</div>;
  if (!song) return <div className="text-white p-8">Song not found</div>;

  const artistName = (allArtists.find((a) => a.id === song.artistId) || {}).name || 'Unknown';

  const sorted = [...comments].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const visible = showAllComments ? sorted : sorted.slice(0, visibleCount);

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-1">
          <div className="h-64 bg-white/10 rounded mb-4 flex items-center justify-center">
            <div className="text-gray-400">Cover</div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="text-3xl font-bold">{song.title}</div>
          <div className="text-sm text-gray-400">{artistName}</div>
          <div className="mt-4 text-gray-300">Plays: {song.plays}</div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded border border-white/5">
        <h2 className="font-semibold mb-3">Comments</h2>

        {/* Comment input area */}
        <div className="mb-4">
          <div className="flex items-start gap-3">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-9 h-9 rounded-full object-cover" />
            <form
              onSubmit={(e) => {
                e.preventDefault();
                postNewComment(text);
              }}
              className="flex-1"
            >
              <div className={`bg-white/10 border border-white/5 rounded-full px-3 py-2 transition transform focus-within:scale-105`}> 
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={handleMainKeyDown}
                  rows={1}
                  placeholder="Write a comment..."
                  className="w-full resize-none bg-transparent text-sm text-white placeholder:text-white/60 outline-none"
                />
              </div>

              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-3 text-white/60 text-sm">
                  <button type="button" className="p-1 rounded hover:bg-white/5"><FiCamera /></button>
                  <button type="button" className="p-1 rounded hover:bg-white/5"><FiGift /></button>
                  <button type="button" className="p-1 rounded hover:bg-white/5"><FiSmile /></button>
                </div>
                <div>
                  <button type="submit" className="px-3 py-1 bg-primary text-black rounded text-sm">Post</button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Comments list */}
        <div className="space-y-4">
          {sorted.length === 0 ? (
            <div className="text-white/60">No comments yet</div>
          ) : (
            visible.map((c) => (
              <article key={c.id} className="flex items-start gap-3">
                <img src={c.user?.avatar || currentUser.avatar} alt={c.user?.name} className="w-9 h-9 rounded-full object-cover mt-1" />

                <div className="flex-1">
                  <div className="inline-block bg-[#242526] p-3 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl rounded-tl-md border border-white/5">
                    <div className="text-sm font-semibold text-white">{c.user?.name || 'User'}</div>
                    <div className="mt-1 text-sm text-white/90 leading-snug">{c.text}</div>
                  </div>

                  <div className="flex items-center gap-4 mt-1 text-sm text-white/60">
                    <button onClick={() => toggleCommentLike(c.id)} className={`hover:underline ${commentLikes[c.id] ? 'text-primary font-medium' : ''}`}>Like</button>
                    <button onClick={() => setReplyOpen((r) => ({ ...r, [c.id]: !r[c.id] }))} className="hover:underline">Reply</button>
                    <div className="text-xs">{timeAgo(c.createdAt)}</div>
                  </div>

                  {/* Reply input */}
                  {replyOpen[c.id] && (
                    <div className="mt-3 flex items-start gap-3 ml-12">
                      <img src={currentUser.avatar} alt="you" className="w-8 h-8 rounded-full object-cover mt-1" />
                      <div className="flex-1">
                        <div className="bg-white/10 border border-white/5 rounded-full px-3 py-2">
                          <textarea
                            value={replyText[c.id] || ''}
                            onChange={(e) => setReplyText((r) => ({ ...r, [c.id]: e.target.value }))}
                            onKeyDown={(e) => handleReplyKeyDown(e, c.id)}
                            rows={1}
                            placeholder="Write a reply..."
                            className="w-full resize-none bg-transparent text-sm text-white placeholder:text-white/60 outline-none"
                          />
                        </div>
                        <div className="flex justify-end mt-2">
                          <button onClick={() => postReply(c.id, replyText[c.id] || '')} className="px-3 py-1 bg-primary text-black rounded text-sm">Reply</button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Nested replies */}
                  {c.replies && c.replies.length > 0 && (
                    <div className="mt-3 space-y-3">
                      {c.replies.map((r) => (
                        <div key={r.id} className="flex items-start gap-3 ml-12">
                          <img src={r.user?.avatar || currentUser.avatar} alt={r.user?.name} className="w-8 h-8 rounded-full object-cover mt-1" />
                          <div>
                            <div className="bg-[#242526] p-2 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl rounded-tl-md border border-white/5 text-sm">
                              <div className="font-semibold text-white text-sm">{r.user?.name || 'User'}</div>
                              <div className="text-sm text-white/90">{r.text}</div>
                            </div>
                            <div className="text-xs text-white/60 mt-1">{timeAgo(r.createdAt)}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))
          )}

          {!showAllComments && sorted.length > visibleCount && (
            <div className="mt-2">
              <button onClick={() => setShowAllComments(true)} className="text-sm text-white/60 hover:underline">View more comments</button>
            </div>
          )}

          {showAllComments && sorted.length > visibleCount && (
            <div className="mt-2">
              <button onClick={() => setShowAllComments(false)} className="text-sm text-white/60 hover:underline">Show fewer comments</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
