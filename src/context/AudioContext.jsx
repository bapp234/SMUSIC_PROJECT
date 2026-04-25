import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { addToGuestHistory } from '../utils/guestHistoryService';

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
  const { user } = useAuth();
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [listeningHistory, setListeningHistory] = useState([]);
  const [hasSavedHistory, setHasSavedHistory] = useState(false);
  const [queue, setQueue] = useState([]);
  const [originalQueue, setOriginalQueue] = useState([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('OFF');

  const historyKey = user ? `smusic_history_${user.userId}` : 'smusic_history_guest';
  const lastTrackKey = user ? `smusic_last_track_${user.userId}` : 'smusic_last_track_guest';

  useEffect(() => {
    const savedTrack = localStorage.getItem(lastTrackKey);
    const savedHistory = localStorage.getItem(historyKey);
    
    if (savedTrack) {
      try {
        setCurrentTrack(JSON.parse(savedTrack));
      } catch (err) {
        console.error('Error parsing saved track:', err);
      }
    } else {
      setCurrentTrack(null);
    }
    
    if (savedHistory) {
      try {
        setListeningHistory(JSON.parse(savedHistory));
      } catch (err) {
        console.error('Error parsing saved history:', err);
        setListeningHistory([]);
      }
    } else {
      setListeningHistory([]);
    }
  }, [user, historyKey, lastTrackKey]);

  const playTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    setHasSavedHistory(false);
    
    localStorage.setItem(lastTrackKey, JSON.stringify(track));

    // Lưu vào guest history nếu là khách
    if (!user) {
      addToGuestHistory(track);
    }
  };

  const saveToHistory = (trackToSave) => {
    if (hasSavedHistory) return;

    try {
      const saved = localStorage.getItem(historyKey);
      let history = [];
      
      if (saved) {
        history = JSON.parse(saved);
      }

      const filteredHistory = history.filter(
        (item) => item.trackId !== trackToSave.trackId && item.title !== trackToSave.title
      );
      const updatedHistory = [trackToSave, ...filteredHistory].slice(0, 5);
      
      localStorage.setItem(historyKey, JSON.stringify(updatedHistory));
      setListeningHistory(updatedHistory);
      setHasSavedHistory(true);
    } catch (err) {
      console.error('Error saving to history:', err);
    }
  };

  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const playQueue = (tracks, startIndex = 0) => {
    setOriginalQueue(tracks);
    setQueue(tracks);
    setQueueIndex(startIndex);
    if (tracks[startIndex]) {
      playTrack(tracks[startIndex]);
    }
  };

  const shuffleArray = (arr) => {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const playNext = () => {
    if (queue.length === 0) return;

    let nextIndex = queueIndex + 1;

    if (nextIndex >= queue.length) {
      if (repeatMode === 'ALL') {
        nextIndex = 0;
      } else {
        setIsPlaying(false);
        return;
      }
    }

    setQueueIndex(nextIndex);
    playTrack(queue[nextIndex]);
  };

  const playPrev = () => {
    if (queue.length === 0) return;

    let prevIndex = queueIndex - 1;

    if (prevIndex < 0) {
      if (repeatMode === 'ALL') {
        prevIndex = queue.length - 1;
      } else {
        prevIndex = 0;
      }
    }

    setQueueIndex(prevIndex);
    playTrack(queue[prevIndex]);
  };

  const toggleShuffle = () => {
    if (isShuffle) {
      setIsShuffle(false);
      const currentTrackId = currentTrack?.id || currentTrack?.trackId;
      const originalIndex = originalQueue.findIndex(
        (track) => (track.id || track.trackId) === currentTrackId
      );
      setQueue(originalQueue);
      setQueueIndex(originalIndex >= 0 ? originalIndex : 0);
    } else {
      setIsShuffle(true);
      const currentTrackId = currentTrack?.id || currentTrack?.trackId;
      const currentTrackIndex = queue.findIndex(
        (track) => (track.id || track.trackId) === currentTrackId
      );
      const beforeCurrent = queue.slice(0, currentTrackIndex);
      const afterCurrent = queue.slice(currentTrackIndex + 1);
      const shuffled = [queue[currentTrackIndex], ...shuffleArray(afterCurrent)];
      setQueue(shuffled);
      setQueueIndex(0);
    }
  };

  const toggleRepeat = () => {
    setRepeatMode((prev) => {
      if (prev === 'OFF') return 'ALL';
      if (prev === 'ALL') return 'ONE';
      return 'OFF';
    });
  };

  const playShuffledQueue = (tracks) => {
    if (!tracks || tracks.length === 0) return;
    const shuffled = shuffleArray(tracks);
    setOriginalQueue(tracks);
    setQueue(shuffled);
    setQueueIndex(0);
    setIsShuffle(true);
    playTrack(shuffled[0]);
  };

  return (
    <AudioContext.Provider
      value={{
        currentTrack,
        isPlaying,
        volume,
        listeningHistory,
        queue,
        queueIndex,
        isShuffle,
        repeatMode,
        playTrack,
        saveToHistory,
        playQueue,
        playShuffledQueue,
        playNext,
        playPrev,
        togglePlayPause,
        toggleShuffle,
        toggleRepeat,
        setIsPlaying,
        setVolume,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export const useAudio = () => {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useAudio must be used within AudioProvider');
  return ctx;
};

export default AudioContext;
