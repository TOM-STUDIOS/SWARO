import { User, Bell, Settings, ChevronRight, Play } from 'lucide-react';
import { Track, Playlist } from '../types';

interface HomeScreenProps {
  onTrackSelect: (track: Track) => void;
  userName: string;
}

export function HomeScreen({ onTrackSelect, userName }: HomeScreenProps) {
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const quickCards = [
    { id: 1, title: 'Tamil Hits 2024', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop', gradient: 'from-red-500/20', subtitle: 'Kollywood' },
    { id: 2, title: 'Telugu Chartbusters', image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=300&fit=crop', gradient: 'from-blue-500/20', subtitle: 'Tollywood' },
    { id: 3, title: 'Bollywood Top 50', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&h=300&fit=crop', gradient: 'from-yellow-500/20', subtitle: 'Hindi' },
    { id: 4, title: 'Kannada Melodies', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop', gradient: 'from-green-500/20', subtitle: 'Sandalwood' },
    { id: 5, title: 'Malayalam Classics', image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop', gradient: 'from-indigo-500/20', subtitle: 'Mollywood' },
    { id: 6, title: 'English Hits', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop', gradient: 'from-purple-500/20', subtitle: 'International' },
  ];

  const recentlyPlayed: Track[] = [
    { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', albumArt: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop', duration: 200, year: '2020', isLiked: true, progress: 45 },
    { id: 2, title: 'Levitating', artist: 'Dua Lipa', albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop', duration: 203, year: '2020', isLiked: false, progress: 0 },
    { id: 3, title: 'Save Your Tears', artist: 'The Weeknd', albumArt: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=200&h=200&fit=crop', duration: 215, year: '2021', isLiked: true, progress: 0 },
    { id: 4, title: 'Good 4 U', artist: 'Olivia Rodrigo', albumArt: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop', duration: 178, year: '2021', isLiked: false, progress: 0 },
    { id: 5, title: 'Peaches', artist: 'Justin Bieber', albumArt: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop', duration: 198, year: '2021', isLiked: true, progress: 0 },
  ];

  const topMixes: Playlist[] = [
    { id: 1, title: 'Rock Mix', description: 'Your favorite rock hits', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=300&fit=crop' },
    { id: 2, title: 'Chill Vibes', description: 'Relax and unwind', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
    { id: 3, title: 'Workout Energy', description: 'Get pumped up', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=300&h=300&fit=crop' },
  ];

  return (
    <div className="h-full overflow-y-auto pb-32 bg-gradient-to-b from-[#1a1a1a] to-[#121212]">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-[#000000]/95 backdrop-blur-lg border-b border-white/5">
        <div className="flex items-center justify-between px-6 py-4">
          <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
            <User size={24} className="text-white" />
          </button>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <Bell size={24} className="text-white" />
            </button>
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <Settings size={24} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Greeting */}
      <div className="px-6 py-6">
        <h1 className="text-3xl font-bold text-white mb-6">
          {greeting()}, {userName}
        </h1>

        {/* Quick Cards Grid - Regional Music */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {quickCards.map((card) => (
            <button
              key={card.id}
              className="flex items-center gap-3 bg-white/5 rounded-lg overflow-hidden hover:bg-white/10 transition-all group"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-20 h-20 object-cover"
              />
              <div className="flex-1 text-left pr-3 min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {card.title}
                </p>
                <p className="text-xs text-[#B3B3B3] truncate">
                  {card.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Recently Played */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-2xl">🔥</span> Recently Played
            </h2>
            <button className="flex items-center gap-1 text-sm text-[#B3B3B3] hover:text-white transition-colors">
              All <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {recentlyPlayed.map((track) => (
              <div
                key={track.id}
                onClick={() => onTrackSelect(track)}
                className="flex-shrink-0 w-36 group cursor-pointer"
              >
                <div className="relative mb-3">
                  <img
                    src={track.albumArt}
                    alt={track.title}
                    className="w-full aspect-square rounded-lg object-cover"
                  />
                  <button className="absolute bottom-2 right-2 w-12 h-12 bg-[#FF4E6B] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-lg">
                    <Play size={20} className="text-white fill-white ml-1" />
                  </button>
                </div>
                <p className="text-sm font-medium text-white truncate mb-1">{track.title}</p>
                <p className="text-xs text-[#B3B3B3] truncate">{track.artist}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Mixes */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-2xl">🎵</span> Your Top Mixes
            </h2>
            <button className="flex items-center gap-1 text-sm text-[#B3B3B3] hover:text-white transition-colors">
              All <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {topMixes.map((mix) => (
              <div
                key={mix.id}
                className="flex-shrink-0 w-44 group cursor-pointer"
              >
                <div className="relative mb-3">
                  <img
                    src={mix.image}
                    alt={mix.title}
                    className="w-full aspect-square rounded-lg object-cover"
                  />
                  <button className="absolute bottom-2 right-2 w-12 h-12 bg-[#FF4E6B] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-lg">
                    <Play size={20} className="text-white fill-white ml-1" />
                  </button>
                </div>
                <p className="text-sm font-medium text-white truncate mb-1">{mix.title}</p>
                <p className="text-xs text-[#B3B3B3] truncate">{mix.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Radio */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-2xl">📻</span> Recommended Radio
          </h2>
          <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-xl p-6 border border-purple-500/20">
            <h3 className="text-lg font-semibold text-white mb-2">Artist Radio</h3>
            <p className="text-sm text-[#B3B3B3] mb-4">Based on your listening history</p>
            <button className="px-6 py-3 bg-white text-black rounded-full font-semibold hover:scale-105 transition-transform">
              Play Radio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
