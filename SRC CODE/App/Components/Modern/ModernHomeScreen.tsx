import { Play, TrendingUp, Sparkles, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { Track } from '../../types';

interface ModernHomeScreenProps {
  onTrackSelect: (track: Track) => void;
  userName: string;
}

export function ModernHomeScreen({ onTrackSelect, userName }: ModernHomeScreenProps) {
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const trendingNow = [
    {
      id: 1,
      title: 'Vaathi Coming',
      artist: 'Anirudh Ravichander',
      albumArt: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop',
      duration: 245,
      year: '2021',
      isLiked: true,
      progress: 0,
      gradient: 'from-red-500 via-orange-500 to-pink-500',
      listeners: '2.4M'
    },
    {
      id: 2,
      title: 'Saami Saami',
      artist: 'Mounika Yadav',
      albumArt: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&h=400&fit=crop',
      duration: 256,
      year: '2021',
      isLiked: false,
      progress: 0,
      gradient: 'from-blue-500 via-purple-500 to-pink-500',
      listeners: '3.1M'
    },
    {
      id: 3,
      title: 'Kesariya',
      artist: 'Arijit Singh',
      albumArt: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=400&fit=crop',
      duration: 278,
      year: '2022',
      isLiked: true,
      progress: 0,
      gradient: 'from-yellow-500 via-orange-500 to-red-500',
      listeners: '5.2M'
    },
  ];

  const categories = [
    { name: 'Tamil Hits', emoji: '🎬', gradient: 'from-red-500 to-pink-500', count: '15K' },
    { name: 'Telugu Vibes', emoji: '🎭', gradient: 'from-blue-500 to-purple-500', count: '18K' },
    { name: 'Bollywood', emoji: '🎪', gradient: 'from-yellow-500 to-orange-500', count: '25K' },
    { name: 'English Hits', emoji: '🎸', gradient: 'from-purple-500 to-pink-500', count: '45K' },
  ];

  return (
    <div className="h-full overflow-y-auto pb-32 relative">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 opacity-50" />
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEgMCA2LTIuNjkgNi02cy0yLjY5LTYtNi02LTYgMi42OS02IDYgMi42OSA2IDYgNnptMCAzNmMzLjMxIDAgNi0yLjY5IDYtNnMtMi42OS02LTYtNi02IDIuNjktNiA2IDIuNjkgNiA2IDZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20" />

      <div className="relative z-10 px-6 pt-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="text-white/60 text-sm mb-2">{greeting()}</p>
          <h1 className="text-4xl font-bold text-white mb-1">
            Welcome back, <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{userName}</span>
          </h1>
        </motion.div>

        {/* Trending Hero Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="text-purple-400" size={24} />
            <h2 className="text-2xl font-bold text-white">Trending Now</h2>
          </div>

          <div className="relative">
            {/* Main Featured Track */}
            <div
              className="relative h-80 rounded-3xl overflow-hidden group cursor-pointer"
              onClick={() => onTrackSelect(trendingNow[0])}
            >
              <img
                src={trendingNow[0].albumArt}
                alt={trendingNow[0].title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${trendingNow[0].gradient} opacity-60`} />
              <div className="absolute inset-0 backdrop-blur-[2px]" />

              {/* Glass Card Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="text-yellow-400" size={20} />
                    <span className="text-yellow-400 text-sm font-semibold">TRENDING #1</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">{trendingNow[0].title}</h3>
                  <p className="text-white/80 text-lg mb-4">{trendingNow[0].artist}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-white/60 text-sm">
                      <span>{trendingNow[0].listeners} listeners</span>
                      <span>•</span>
                      <span>{trendingNow[0].year}</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl"
                    >
                      <Play size={28} className="text-white fill-white ml-1" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>

            {/* Small Trending Cards */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {trendingNow.slice(1).map((track, index) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  onClick={() => onTrackSelect(track)}
                  className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer"
                >
                  <img
                    src={track.albumArt}
                    alt={track.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${track.gradient} opacity-50`} />

                  <div className="absolute inset-0 p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-semibold">
                        #{index + 2}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Play size={18} className="text-white fill-white ml-0.5" />
                      </motion.button>
                    </div>

                    <div className="backdrop-blur-md bg-black/20 rounded-xl p-3">
                      <h4 className="text-white font-bold text-sm truncate">{track.title}</h4>
                      <p className="text-white/70 text-xs truncate">{track.artist}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-pink-400" size={24} />
            <h2 className="text-2xl font-bold text-white">Browse Categories</h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative h-32 rounded-2xl overflow-hidden cursor-pointer group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient}`} />
                <div className="absolute inset-0 backdrop-blur-sm bg-black/10" />

                <div className="absolute inset-0 p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-5xl opacity-80">{category.emoji}</span>
                    <span className="bg-white/20 backdrop-blur-md px-2 py-1 rounded-full text-white text-xs font-semibold">
                      {category.count} songs
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-lg">{category.name}</h3>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-2 gap-4 mb-8"
        >
          <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
              <Sparkles size={24} className="text-white" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">AI Generator</h3>
            <p className="text-white/60 text-sm">Create music from text</p>
          </div>

          <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp size={24} className="text-white" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Your Stats</h3>
            <p className="text-white/60 text-sm">View listening insights</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
