import { motion } from 'motion/react';
import { ChevronLeft, Play, MoreVertical } from 'lucide-react';

interface DownloadedSongsScreenProps {
  onBack: () => void;
  onTrackSelect: (track: any) => void;
}

export function DownloadedSongsScreen({ onBack, onTrackSelect }: DownloadedSongsScreenProps) {
  const downloadedSongs = [
    {
      id: 1,
      title: 'Vaathi Coming',
      artist: 'Anirudh Ravichander',
      image: 'https://images.unsplash.com/photo-1559732277-7453b141e3a1?w=100&h=100&fit=crop',
      duration: '3:45',
      size: '8.5 MB',
    },
    {
      id: 2,
      title: 'Chellamma',
      artist: 'AR Rahman',
      image: 'https://images.unsplash.com/photo-1589154904762-c258f3497b6b?w=100&h=100&fit=crop',
      duration: '4:12',
      size: '9.2 MB',
    },
    {
      id: 3,
      title: 'Saami Saami',
      artist: 'Thaman S',
      image: 'https://images.unsplash.com/photo-1510279410431-2d0808d69bf8?w=100&h=100&fit=crop',
      duration: '3:18',
      size: '7.8 MB',
    },
  ];

  return (
    <div className="h-full overflow-y-auto pb-28 bg-gradient-to-b from-[#000000] via-[#111111] to-[#000000]">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center">
            <ChevronLeft size={24} className="text-white" />
          </button>
          <h1 className="text-white font-semibold text-lg">Downloaded Songs</h1>
          <div className="w-10" />
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-white/60 text-sm">{downloadedSongs.length} songs downloaded</p>
          <p className="text-white/60 text-sm">25.5 MB total</p>
        </div>

        {/* Songs List */}
        <div className="space-y-3">
          {downloadedSongs.map((song, index) => (
            <motion.div
              key={song.id}
              className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <img src={song.image} alt={song.title} className="w-14 h-14 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-medium truncate">{song.title}</h3>
                <p className="text-white/60 text-sm truncate">{song.artist}</p>
                <p className="text-white/40 text-xs">{song.duration} • {song.size}</p>
              </div>
              <button className="w-10 h-10 bg-[#FF4E6B] rounded-full flex items-center justify-center">
                <Play size={16} className="text-white fill-white ml-0.5" />
              </button>
              <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <MoreVertical size={18} className="text-white" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
