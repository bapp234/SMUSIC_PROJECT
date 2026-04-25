import React, { useEffect, useRef, useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import poster from '../../assets/poster/poster1.jpg';
import playIcon from '../../assets/icon/Play.svg';
import pauseIcon from '../../assets/icon/Pause.svg';
import stopIcon from '../../assets/icon/Stop.svg';
import nextIcon from '../../assets/icon/Forward.svg';
import prevIcon from '../../assets/icon/Rewind.svg';
import shuffleIcon from '../../assets/icon/Shuffle.svg';
import repeatIcon from '../../assets/icon/repeat.svg';
import likeIcon from '../../assets/icon/like.svg';
import likedIcon from '../../assets/icon/likefill.svg';
import moreIcon from '../../assets/icon/more.svg';
import qualityIcon from '../../assets/icon/Quality.svg';
import downloadIcon from '../../assets/icon/Download.svg';
import volumeIcon from '../../assets/icon/Volume.svg';

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export default function MusicPlayer() {
  const {
    currentTrack,
    isPlaying,
    setIsPlaying,
    volume,
    setVolume,
    saveToHistory,
    playNext,
    playPrev,
    toggleShuffle,
    toggleRepeat,
    isShuffle,
    repeatMode,
  } = useAudio();

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [liked, setLiked] = useState(false);
  const [quality, setQuality] = useState('320kbps');
  const [showQuality, setShowQuality] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const hasDownloadPermission = true;

  const audioRef = useRef(null);
  const qualityRef = useRef(null);
  const moreRef = useRef(null);
  const prevVolumeRef = useRef(volume);
  const listenTimeRef = useRef(0);
  const lastTimeRef = useRef(0);

  // Playback handled via the HTML5 audio element; no interval needed.

  useEffect(() => {
    function handleClick(e) {
      if (showQuality && qualityRef.current && !qualityRef.current.contains(e.target)) setShowQuality(false);
      if (showMore && moreRef.current && !moreRef.current.contains(e.target)) setShowMore(false);
    }
    window.addEventListener('mousedown', handleClick);
    return () => window.removeEventListener('mousedown', handleClick);
  }, [showQuality, showMore]);

  // Update real audio element volume when volume or mute changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100;
    }
  }, [volume, isMuted]);

  // Auto-play / reset when track changes
  useEffect(() => {
    if (!currentTrack) return;
    listenTimeRef.current = 0;
    lastTimeRef.current = 0;
    setCurrentTime(0);
    setDuration(0);
    if (audioRef.current) {
      try {
        audioRef.current.load && audioRef.current.load();
        const p = audioRef.current.play && audioRef.current.play();
        if (p && typeof p.then === 'function') {
          p.then(() => setIsPlaying(true)).catch((err) => {
            // Gracefully handle NotAllowedError from autoplay policy
            if (err.name === 'NotAllowedError') {
              console.warn('Autoplay blocked by browser policy');
              setIsPlaying(false);
            } else {
              console.error('Audio playback error:', err);
              setIsPlaying(false);
            }
          });
        } else {
          setIsPlaying(true);
        }
      } catch (e) {
        console.error('Audio initialization error:', e);
        setIsPlaying(false);
      }
    }
  }, [currentTrack]);

  // If no track provided, hide the player
  if (!currentTrack) return null;

  const togglePlay = async () => {
    if (!audioRef.current) return;
    try {
      if (!isPlaying) {
        const p = audioRef.current.play();
        if (p && typeof p.then === 'function') {
          await p;
          setIsPlaying(true);
        } else {
          setIsPlaying(true);
        }
      } else {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    } catch (err) {
      // Handle NotAllowedError (autoplay policy)
      if (err.name === 'NotAllowedError') {
        console.warn('Autoplay not allowed by browser policy');
        setIsPlaying(false);
      } else {
        console.error('Play/pause error:', err);
        setIsPlaying(false);
      }
    }
  };

  const toggleLike = () => setLiked((l) => !l);
  const selectQuality = (q) => {
    setQuality(q);
    setShowQuality(false);
  };

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const toggleMute = () => {
    if (isMuted) {
      const restore = prevVolumeRef.current || 80;
      setVolume(restore);
      setIsMuted(false);
    } else {
      prevVolumeRef.current = volume || 80;
      setVolume(0);
      setIsMuted(true);
    }
  };

  const handleMoreAction = (action) => {
    setShowMore(false);
    if (action === 'share') alert('Share dialog (placeholder)');
    if (action === 'report') alert('Report dialog (placeholder)');
    if (action === 'add') alert('Added to your list (placeholder)');
    if (action === 'download') alert('Download started (placeholder)');
  };

  // Audio event handlers
  const onTimeUpdate = () => {
    if (audioRef.current) {
      const currentTime = audioRef.current.currentTime || 0;
      const delta = currentTime - lastTimeRef.current;

      if (delta > 0 && delta <= 1) {
        listenTimeRef.current += delta;
      }

      lastTimeRef.current = currentTime;
      setCurrentTime(currentTime);

      if (currentTrack && listenTimeRef.current >= 15) {
        saveToHistory(currentTrack);
      }
    }
  };
  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 0);
      setCurrentTime(audioRef.current.currentTime || 0);
    }
  };
  const onEnded = () => {
    if (repeatMode === 'ONE') {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
      return;
    }
    playNext();
  };

  return (
    <div className="fixed bottom-0 left-0 w-full h-20 bg-[#0a0a0a]/80 backdrop-blur-lg border-t border-gray-700/20 z-50">
      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between relative">
        {/* Hidden audio element for real playback */}
        <audio
          ref={audioRef}
          src={currentTrack?.fileUrl || currentTrack?.audioUrl}
          preload="metadata"
          onTimeUpdate={onTimeUpdate}
          onLoadedMetadata={onLoadedMetadata}
          onEnded={onEnded}
          style={{ display: 'none' }}
        />
        <div className="flex items-center gap-3 w-1/3 min-w-0">
          <img src={currentTrack?.coverUrl || poster} alt="cover" className="w-12 h-12 rounded object-cover flex-shrink-0" />
          <div className="min-w-0">
            <div className="text-sm font-semibold truncate">{currentTrack?.title}</div>
            <div className="text-xs text-gray-400 truncate">{currentTrack?.artistName}</div>
          </div>

          <button onClick={toggleLike} aria-label="Like" className="ml-2 p-1 transition-transform duration-150 hover:scale-110">
            {liked ? (
              <img src={likedIcon} alt="Liked" className="w-5 h-5" />
            ) : (
              <img src={likeIcon} alt="Like" className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="flex flex-col items-center w-1/3 px-4">
          <div className="flex items-center gap-3">
            <button onClick={toggleShuffle} className={`p-2 ${isShuffle ? 'text-primary' : 'text-white hover:text-primary'} transition-transform transform hover:scale-110`} aria-label="Shuffle">
              <img src={shuffleIcon} alt="Shuffle" className="w-5 h-5" />
            </button>

            <button onClick={playPrev} className="p-2 text-white hover:text-primary transition-transform transform hover:scale-110" aria-label="Previous">
              <img src={prevIcon} alt="Prev" className="w-5 h-5" />
            </button>

            <button onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'} className="p-0 rounded-full hover:scale-105 transition-transform">
              <img src={isPlaying ? pauseIcon : playIcon} alt={isPlaying ? 'Pause' : 'Play'} className="w-12 h-12" />
            </button>

            <button onClick={playNext} className="p-2 text-white hover:text-primary transition-transform transform hover:scale-110" aria-label="Next">
              <img src={nextIcon} alt="Next" className="w-5 h-5" />
            </button>

            <button onClick={toggleRepeat} className={`p-2 relative ${repeatMode !== 'OFF' ? 'text-primary' : 'text-white hover:text-primary'} transition-transform transform hover:scale-110`} aria-label="Repeat">
              <img src={repeatIcon} alt="Repeat" className="w-5 h-5" />
              {repeatMode === 'ONE' && <span className="absolute -top-1 -right-1 bg-primary text-xs text-white rounded-full w-4 h-4 flex items-center justify-center">1</span>}
            </button>
          </div>

          <div className="flex items-center gap-3 w-full mt-2">
            <span className="text-xs text-gray-400">{formatTime(currentTime)}</span>
            <div className="flex-1 px-2">
              <div
                className="w-full h-2 bg-gray-800/10 rounded-full relative cursor-pointer"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const pct = Math.max(0, Math.min(1, clickX / rect.width));
                  if (audioRef.current) audioRef.current.currentTime = pct * (duration || 0);
                  setCurrentTime(Math.round(pct * (duration || 0)));
                }}
              >
                {(() => {
                  const pct = duration ? (currentTime / duration) * 100 : 0;
                  return (
                    <>
                      <div
                        className="absolute left-0 top-0 h-2 rounded-full bg-gradient-to-r from-primary to-pink-500 shadow-[0_0_10px_rgba(192,38,211,0.5)]"
                        style={{ width: `${pct}%` }}
                      />
                      <div
                        className="absolute top-1/2 -translate-y-1/2 rounded-full bg-white w-3 h-3"
                        style={{ left: `${pct}%`, transform: 'translate(-50%, -50%)' }}
                      />
                    </>
                  );
                })()}
              </div>
            </div>
            <span className="text-xs text-gray-400">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 w-1/3 justify-end relative">
          <div className="flex items-center gap-3">
            <div className="relative" ref={qualityRef}>
              <button onClick={() => setShowQuality((s) => !s)} className="text-sm text-gray-300 hover:text-white px-2 py-1 rounded transition-transform transform hover:scale-110">
                <img src={qualityIcon} alt="Quality" className="inline w-4 h-4 mr-2" />
                {quality}
              </button>
                      {showQuality && (
                <div className="absolute bottom-12 right-0 bg-dark/95 border border-gray-700/20 rounded shadow-md py-2 w-40">
                  <button onClick={() => selectQuality('128kbps')} className={`w-full text-left px-3 py-2 hover:bg-gray-800/10 ${quality === '128kbps' ? 'text-primary' : 'text-white'}`}>128 kbps</button>
                  <button onClick={() => selectQuality('320kbps')} className={`w-full text-left px-3 py-2 hover:bg-gray-800/10 ${quality === '320kbps' ? 'text-primary' : 'text-white'}`}>320 kbps</button>
                  <button onClick={() => selectQuality('Lossless')} className={`w-full text-left px-3 py-2 hover:bg-gray-800/10 ${quality === 'Lossless' ? 'text-primary' : 'text-white'}`}>Lossless</button>
                </div>
              )}
            </div>

            <button onClick={() => setShowMore((s) => !s)} ref={moreRef} className="p-2 text-white hover:text-primary transition-transform transform hover:scale-110">
              <img src={moreIcon} alt="More" className="w-5 h-5" />
            </button>

            {showMore && (
              <div className="absolute bottom-12 right-0 bg-dark/95 border border-gray-700/20 rounded shadow-md py-2 w-44">
                <button onClick={() => handleMoreAction('share')} className="w-full text-left px-3 py-2 hover:bg-gray-800/10 text-white">Share</button>
                <button onClick={() => handleMoreAction('report')} className="w-full text-left px-3 py-2 hover:bg-gray-800/10 text-white">Report</button>
                <button onClick={() => handleMoreAction('add')} className="w-full text-left px-3 py-2 hover:bg-gray-800/10 text-white">Add to MyList</button>
                {hasDownloadPermission && (
                  <button onClick={() => handleMoreAction('download')} className="w-full text-left px-3 py-2 hover:bg-gray-800/10 text-white">
                    <img src={downloadIcon} alt="Download" className="inline w-4 h-4 mr-2" />
                    Download
                  </button>
                )}
              </div>
            )}
          </div>

          <button onClick={stopPlayback} className="text-gray-300 hover:text-white p-1">
            <img src={stopIcon} alt="Stop" className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button onClick={toggleMute} className="p-1 transition-transform transform hover:scale-110">
              <img src={volumeIcon} alt={isMuted ? 'Unmute' : 'Volume'} className={`w-5 h-5 ${isMuted ? 'opacity-40' : ''}`} />
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
                if (v === 0) setIsMuted(true);
                else setIsMuted(false);
              }}
              className="w-24"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
