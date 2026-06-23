import { motion } from 'motion/react';
import { ChevronLeft, Play, Heart } from 'lucide-react';

interface LikedSongsScreenProps {
  onBack: () => void;
  onTrackSelect: (track: any) => void;
}

export function LikedSongsScreen({ onBack, onTrackSelect }: LikedSongsScreenProps) {
  const likedSongs = [
    {
      id: 1,
      title: 'Rowdy Baby',
      artist: 'Yuvan Shankar Raja',
      album: 'Maari 2',
      image: 'https://images.unsplash.com/photo-1563330232-57114bb0823c?w=100&h=100&fit=crop',
      duration: '3:28',
    },
    {
      id: 2,
      title: 'Kaadhal Rojave',
      artist: 'Ilaiyaraaja',
      album: 'Roja',
      image: 'https://images.unsplash.com/photo-1701100629891-2f1aae1efed6?w=100&h=100&fit=crop',
      duration: '4:03',
    },
    {
      id: 3,
      title: 'Ninna Kori',
      artist: 'Sai Abhyankkar',
      album: 'Gentleman',
      image: 'https://images.unsplash.com/photo-1525183480399-e8706926adac?w=100&h=100&fit=crop',
      duration: '4:36',
    },
    {
      id: 4,
      title: 'Vaathi Coming',
      artist: 'Anirudh Ravichander',
      album: 'Master',
      image: 'https://images.unsplash.com/photo-1559732277-7453b141e3a1?w=100&h=100&fit=crop',
      duration: '3:45',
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
          <h1 className="text-white font-semibold text-lg">Liked Songs</h1>
          <div className="w-10" />
        </div>

        {/* Header Info */}
        <div className="mb-6">
          <div className="w-full h-48 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl mb-4 flex items-center justify-center">
            <Heart size={80} className="text-white fill-white" />
          </div>
          <h2 className="text-white text-2xl font-bold mb-2">Liked Songs</h2>
          <p className="text-white/60 text-sm">{likedSongs.length} songs</p>
        </div>

        {/* Play All Button */}
        <motion.button
          className="w-full bg-[#FF4E6B] text-black py-4 rounded-full font-bold flex items-center justify-center gap-2 mb-6"
          whileTap={{ scale: 0.98 }}
        >
          <Play size={20} className="fill-black" />
          Play All
        </motion.button>

        {/* Songs List */}
        <div className="space-y-2">
          {likedSongs.map((song, index) => (
            <motion.div
              key={song.id}
              className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <img src={song.image} alt={song.title} className="w-14 h-14 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-medium truncate">{song.title}</h3>
                <p className="text-white/60 text-sm truncate">{song.artist} • {song.album}</p>
              </div>
              <p className="text-white/40 text-sm">{song.duration}</p>
              <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <Heart size={18} className="text-[#FF4E6B] fill-[#FF4E6B]" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
