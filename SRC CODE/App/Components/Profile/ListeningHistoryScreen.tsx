import { motion } from 'motion/react';
import { ChevronLeft, Clock, Play, MoreVertical } from 'lucide-react';
import { Track } from '../../types';

interface ListeningHistoryScreenProps {
  onBack: () => void;
  onTrackSelect: (track: Track) => void;
}

export function ListeningHistoryScreen({ onBack, onTrackSelect }: ListeningHistoryScreenProps) {
  const historyTracks: (Track & { playedAt: string })[] = [
    {
      id: 1,
      title: 'Vaathi Coming',
      artist: 'Anirudh Ravichander',
      albumArt: 'https://images.unsplash.com/photo-1559732277-7453b141e3a1?w=400&h=400&fit=crop',
      duration: 225,
      year: '2021',
      isLiked: true,
      progress: 0,
      playedAt: 'Today, 2:30 PM'
    },
    {
      id: 2,
      title: 'Chellamma',
      artist: 'AR Rahman',
      albumArt: 'https://images.unsplash.com/photo-1589154904762-c258f3497b6b?w=400&h=400&fit=crop',
      duration: 234,
      year: '2021',
      isLiked: false,
      progress: 0,
      playedAt: 'Today, 1:15 PM'
    },
    {
      id: 3,
      title: 'Saami Saami',
      artist: 'Thaman S',
      albumArt: 'https://images.unsplash.com/photo-1627773755683-dfcf2774596a?w=400&h=400&fit=crop',
      duration: 189,
      year: '2021',
      isLiked: true,
      progress: 0,
      playedAt: 'Yesterday, 8:45 PM'
    },
    {
      id: 4,
      title: 'Rowdy Baby',
      artist: 'Yuvan Shankar Raja',
      albumArt: 'https://images.unsplash.com/photo-1563330232-57114bb0823c?w=400&h=400&fit=crop',
      duration: 198,
      year: '2018',
      isLiked: false,
      progress: 0,
      playedAt: 'Yesterday, 5:20 PM'
    },
    {
      id: 5,
      title: 'Kaadhal Rojave',
      artist: 'Ilaiyaraaja',
      albumArt: 'https://images.unsplash.com/photo-1701100629891-2f1aae1efed6?w=400&h=400&fit=crop',
      duration: 243,
      year: '1992',
      isLiked: true,
      progress: 0,
      playedAt: '2 days ago'
    },
  ];

  return (
    <div className="h-full overflow-y-auto pb-28 bg-gradient-to-b from-[#000000] via-[#111111] to-[#000000]">
      {/* Header */}
      <motion.div
        className="px-6 pt-12 pb-6 sticky top-0 bg-gradient-to-b from-[#000000] to-transparent z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-2xl font-bold">Listening History</h1>
            <p className="text-white/60 text-sm">Your recently played tracks</p>
          </div>
          <Clock size={32} className="text-[#FF4E6B]" />
        </div>
      </motion.div>

      {/* History List */}
      <div className="px-6 space-y-3">
        {historyTracks.map((track, index) => (
          <motion.div
            key={track.id}
            className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 hover:bg-white/10 transition-colors"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={track.albumArt}
                  alt={track.title}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <button
                  onClick={() => onTrackSelect(track)}
                  className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                >
                  <Play size={24} className="text-white fill-white" />
                </button>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold text-base truncate">{track.title}</h3>
                <p className="text-white/60 text-sm truncate">{track.artist}</p>
                <p className="text-white/40 text-xs mt-1">{track.playedAt}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-white/60 text-sm">
                  {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
                </span>
                <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <MoreVertical size={20} className="text-white/60" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Clear History Button */}
      <div className="px-6 mt-8">
        <button
          onClick={() => alert('History cleared!')}
          className="w-full bg-red-500/20 border-2 border-red-500/50 rounded-2xl p-4 text-red-400 font-semibold hover:bg-red-500/30 transition-colors"
        >
          Clear All History
        </button>
      </div>
    </div>
  );
}
