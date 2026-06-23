import { Play, Pause, Heart, SkipForward } from 'lucide-react';
import { Track } from '../types';

interface MiniPlayerProps {
  track: Track | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onExpand: () => void;
  onToggleLike: () => void;
}

export function MiniPlayer({ track, isPlaying, onTogglePlay, onExpand, onToggleLike }: MiniPlayerProps) {
  if (!track) return null;

  return (
    <div
      onClick={onExpand}
      className="fixed bottom-20 left-0 right-0 bg-gradient-to-r from-[#282828] to-[#1a1a1a] border-t border-white/10 cursor-pointer transition-all hover:bg-[#2a2a2a]"
    >
      <div className="flex items-center gap-3 px-4 py-2">
        <img
          src={track.albumArt}
          alt={track.title}
          className="w-12 h-12 rounded-md"
        />
        <div className="flex-1 min-w-0">
          <p className="text-white text-sm font-medium truncate">{track.title}</p>
          <p className="text-[#B3B3B3] text-xs truncate">{track.artist}</p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleLike();
          }}
          className="p-2 transition-colors"
        >
          <Heart
            size={20}
            className={track.isLiked ? 'text-[#FF4E6B] fill-current' : 'text-[#B3B3B3]'}
          />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onTogglePlay();
          }}
          className="p-2 transition-colors hover:scale-105"
        >
          {isPlaying ? (
            <Pause size={24} className="text-white fill-white" />
          ) : (
            <Play size={24} className="text-white fill-white" />
          )}
        </button>
      </div>
      <div className="h-1 bg-white/10">
        <div
          className="h-full bg-[#FF4E6B] transition-all"
          style={{ width: `${track.progress || 0}%` }}
        />
      </div>
    </div>
  );
}
