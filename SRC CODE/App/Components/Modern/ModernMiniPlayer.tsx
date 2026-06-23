import { Play, Pause, Heart, SkipForward, ChevronUp } from 'lucide-react';
import { Track } from '../../types';
import { motion } from 'motion/react';

interface ModernMiniPlayerProps {
  track: Track | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onExpand: () => void;
  onToggleLike: () => void;
}

export function ModernMiniPlayer({ track, isPlaying, onTogglePlay, onExpand, onToggleLike }: ModernMiniPlayerProps) {
  if (!track) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      onClick={onExpand}
      className="fixed bottom-20 left-4 right-4 z-30 cursor-pointer"
    >
      {/* Glass Card */}
      <div className="relative overflow-hidden rounded-2xl backdrop-blur-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl">
        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${track.progress || 0}%` }}
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
          />
        </div>

        <div className="p-3 flex items-center gap-3">
          {/* Album Art */}
          <div className="relative flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl blur-md opacity-60" />
            <img
              src={track.albumArt}
              alt={track.title}
              className="relative w-14 h-14 rounded-xl object-cover"
            />
          </div>

          {/* Track Info */}
          <div className="flex-1 min-w-0">
            <h4 className="text-white font-semibold text-sm truncate">{track.title}</h4>
            <p className="text-white/60 text-xs truncate">{track.artist}</p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                onToggleLike();
              }}
              className="p-2"
            >
              <Heart
                size={20}
                className={track.isLiked ? 'text-pink-500 fill-pink-500' : 'text-white/60'}
              />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                onTogglePlay();
              }}
              className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
            >
              {isPlaying ? (
                <Pause size={18} className="text-white fill-white" />
              ) : (
                <Play size={18} className="text-white fill-white ml-0.5" />
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onExpand}
              className="p-2"
            >
              <ChevronUp size={20} className="text-white/60" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
