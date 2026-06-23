import { X, Heart, SkipBack, Play, Pause, SkipForward, Repeat, Shuffle, Share2, MoreVertical, Volume2 } from 'lucide-react';
import { Track } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface ModernPlayerProps {
  track: Track | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onClose: () => void;
  onToggleLike: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function ModernPlayer({ track, isPlaying, onTogglePlay, onClose, onToggleLike, onPrevious, onNext }: ModernPlayerProps) {
  const [volume, setVolume] = useState(70);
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
      initial={{ y: '100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: '100%', opacity: 0 }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-0 z-50 overflow-hidden"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-orange-900 animate-gradient" />

      {/* Blur Layer */}
      <div className="absolute inset-0">
        <img
          src={track.albumArt}
          alt={track.title}
          className="w-full h-full object-cover opacity-30 blur-3xl scale-110"
        />
      </div>

      {/* Glass Container */}
      <div className="relative h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="w-12 h-12 backdrop-blur-xl bg-white/10 rounded-full flex items-center justify-center border border-white/20"
          >
            <X size={24} className="text-white" />
          </motion.button>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 backdrop-blur-xl bg-white/10 rounded-full flex items-center justify-center border border-white/20"
            >
              <Share2 size={20} className="text-white" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 backdrop-blur-xl bg-white/10 rounded-full flex items-center justify-center border border-white/20"
            >
              <MoreVertical size={20} className="text-white" />
            </motion.button>
          </div>
        </div>

        {/* Album Art */}
        <div className="flex-1 flex items-center justify-center px-12">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-3xl opacity-60" />

            {/* Album Art */}
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="relative w-80 h-80 rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={track.albumArt}
                alt={track.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Track Info & Controls */}
        <div className="px-8 pb-safe">
          {/* Track Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-8 text-center"
          >
            <h1 className="text-3xl font-bold text-white mb-2">{track.title}</h1>
            <p className="text-white/70 text-lg">{track.artist}</p>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <div className="relative h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-xl">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${track.progress || 0}%` }}
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
              />
              {/* Thumb */}
              <div
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg"
                style={{ left: `${track.progress || 0}%`, marginLeft: '-8px' }}
              />
            </div>
            <div className="flex justify-between mt-2 text-sm text-white/60">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(remainingTime)}</span>
            </div>
          </motion.div>

          {/* Main Controls */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-between mb-6"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsShuffle(!isShuffle)}
              className={`p-3 rounded-xl transition-all ${
                isShuffle ? 'bg-white/20 backdrop-blur-xl' : ''
              }`}
            >
              <Shuffle size={24} className={isShuffle ? 'text-purple-400' : 'text-white/60'} />
            </motion.button>

            <div className="flex items-center gap-6">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onPrevious}
                className="p-3"
              >
                <SkipBack size={32} className="text-white fill-white" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onTogglePlay}
                className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl"
              >
                {isPlaying ? (
                  <Pause size={36} className="text-white fill-white" />
                ) : (
                  <Play size={36} className="text-white fill-white ml-1" />
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onNext}
                className="p-3"
              >
                <SkipForward size={32} className="text-white fill-white" />
              </motion.button>
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsRepeat(!isRepeat)}
              className={`p-3 rounded-xl transition-all ${
                isRepeat ? 'bg-white/20 backdrop-blur-xl' : ''
              }`}
            >
              <Repeat size={24} className={isRepeat ? 'text-purple-400' : 'text-white/60'} />
            </motion.button>
          </motion.div>

          {/* Secondary Controls */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-between backdrop-blur-xl bg-white/10 rounded-2xl p-4 border border-white/20"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onToggleLike}
              className="p-2"
            >
              <Heart
                size={24}
                className={track.isLiked ? 'text-pink-500 fill-pink-500' : 'text-white/60'}
              />
            </motion.button>

            <div className="flex items-center gap-3 flex-1 mx-4">
              <Volume2 size={20} className="text-white/60" />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="flex-1 h-2 bg-white/20 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #a855f7 0%, #ec4899 ${volume}%, rgba(255,255,255,0.2) ${volume}%, rgba(255,255,255,0.2) 100%)`
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
