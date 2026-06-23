import { ChevronDown, Heart, SkipBack, Play, Pause, SkipForward, Repeat, Shuffle, Mic2, Smartphone, List, Share2, MoreHorizontal } from 'lucide-react';
import { Track } from '../types';
import { motion } from 'motion/react';
import { useState } from 'react';

interface FullPlayerProps {
  track: Track | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onClose: () => void;
  onToggleLike: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function FullPlayer({ track, isPlaying, onTogglePlay, onClose, onToggleLike, onPrevious, onNext }: FullPlayerProps) {
  const [showLyrics, setShowLyrics] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);

  if (!track) return null;

  const currentTime = Math.floor((track.progress || 0) * track.duration / 100);
  const remainingTime = track.duration - currentTime;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-0 z-50 bg-gradient-to-b from-[#282828] via-[#1a1a1a] to-[#121212] overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <button onClick={onClose} className="p-2 -ml-2">
          <ChevronDown size={28} className="text-white" />
        </button>
        <span className="text-sm text-[#B3B3B3]">Playing from Playlist</span>
        <button className="p-2 -mr-2">
          <MoreHorizontal size={24} className="text-white" />
        </button>
      </div>

      <div className="flex flex-col items-center px-8 pt-8">
        {/* Album Art */}
        <motion.div
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl mb-8"
        >
          <img
            src={track.albumArt}
            alt={track.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Track Info */}
        <div className="w-full mb-6">
          <h1 className="text-2xl font-bold text-white mb-2 text-center bg-gradient-to-r from-white to-[#B3B3B3] bg-clip-text text-transparent">
            {track.title}
          </h1>
          <p className="text-base text-[#B3B3B3] text-center">
            {track.artist} • {track.year}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full mb-2">
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${track.progress || 0}%` }}
            />
          </div>
        </div>
        <div className="flex justify-between w-full text-xs text-[#B3B3B3] mb-8">
          <span>{formatTime(currentTime)}</span>
          <span>-{formatTime(remainingTime)}</span>
        </div>

        {/* Main Controls */}
        <div className="flex items-center justify-center gap-8 mb-6 w-full">
          <button
            onClick={onToggleLike}
            className="transition-transform hover:scale-110"
          >
            <Heart
              size={24}
              className={track.isLiked ? 'text-[#FF4E6B] fill-current' : 'text-[#B3B3B3]'}
            />
          </button>

          <button
            onClick={onPrevious}
            className="transition-transform hover:scale-110"
          >
            <SkipBack size={32} className="text-white fill-white" />
          </button>

          <button
            onClick={onTogglePlay}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <Pause size={32} className="text-black fill-black ml-0" />
            ) : (
              <Play size={32} className="text-white fill-white ml-1" />
            )}
          </button>

          <button
            onClick={onNext}
            className="transition-transform hover:scale-110"
          >
            <SkipForward size={32} className="text-white fill-white" />
          </button>

          <button
            onClick={() => setIsRepeat(!isRepeat)}
            className="transition-transform hover:scale-110"
          >
            <Repeat size={24} className={isRepeat ? 'text-[#FF4E6B]' : 'text-[#B3B3B3]'} />
          </button>
        </div>

        {/* Secondary Actions */}
        <div className="flex items-center justify-around w-full max-w-md">
          <button
            onClick={() => setShowLyrics(!showLyrics)}
            className="flex flex-col items-center gap-1"
          >
            <Mic2 size={20} className={showLyrics ? 'text-[#FF4E6B]' : 'text-[#B3B3B3]'} />
            <span className="text-[10px] text-[#B3B3B3]">Lyrics</span>
          </button>

          <button className="flex flex-col items-center gap-1">
            <Smartphone size={20} className="text-[#B3B3B3]" />
            <span className="text-[10px] text-[#B3B3B3]">Device</span>
          </button>

          <button className="flex flex-col items-center gap-1">
            <List size={20} className="text-[#B3B3B3]" />
            <span className="text-[10px] text-[#B3B3B3]">Queue</span>
          </button>

          <button className="flex flex-col items-center gap-1">
            <Share2 size={20} className="text-[#B3B3B3]" />
            <span className="text-[10px] text-[#B3B3B3]">Share</span>
          </button>

          <button
            onClick={() => setIsShuffle(!isShuffle)}
            className="flex flex-col items-center gap-1"
          >
            <Shuffle size={20} className={isShuffle ? 'text-[#FF4E6B]' : 'text-[#B3B3B3]'} />
            <span className="text-[10px] text-[#B3B3B3]">Shuffle</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
