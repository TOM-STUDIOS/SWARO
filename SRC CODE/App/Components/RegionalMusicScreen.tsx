import { Play, Heart, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { tamilSongs } from '../data/tamilSongs';
import { teluguSongs } from '../data/teluguSongs';
import { hindiSongs } from '../data/hindiSongs';
import { kannadaSongs } from '../data/kannadaSongs';
import { malayalamSongs } from '../data/malayalamSongs';
import { Track } from '../types';
import { englishSongs } from '../data/englishSongs';

interface RegionalMusicScreenProps {
  onTrackSelect: (track: Track) => void;
  onToggleLike?: (track: Track) => void;
}

export function RegionalMusicScreen({ onTrackSelect, onToggleLike }: RegionalMusicScreenProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  const languages = [
    {
      id: 'tamil',
      name: 'Tamil',
      emoji: '🎬',
      color: 'from-red-500 to-orange-500',
      industry: 'Kollywood',
      songs: 15420,
      bgImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop'
    },
    {
      id: 'kannada',
      name: 'Kannada',
      emoji: '🎵',
      color: 'from-green-500 to-teal-500',
      industry: 'Sandalwood',
      songs: 8920,
      bgImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop'
    },
    {
      id: 'telugu',
      name: 'Telugu',
      emoji: '🎭',
      color: 'from-blue-500 to-purple-500',
      industry: 'Tollywood',
      songs: 18750,
      bgImage: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800&h=400&fit=crop'
    },
    {
      id: 'malayalam',
      name: 'Malayalam',
      emoji: '🎼',
      color: 'from-indigo-500 to-blue-500',
      industry: 'Mollywood',
      songs: 10560,
      bgImage: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&h=400&fit=crop'
    },
    {
      id: 'english',
      name: 'English',
      emoji: '🎸',
      color: 'from-purple-500 to-pink-500',
      industry: 'Hollywood',
      songs: 45230,
      bgImage: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=400&fit=crop'
    },
    {
      id: 'hindi',
      name: 'Hindi',
      emoji: '🎪',
      color: 'from-yellow-500 to-red-500',
      industry: 'Bollywood',
      songs: 25890,
      bgImage: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&h=400&fit=crop'
    },
  ];







  const getSongsForLanguage = (langId: string) => {
    switch (langId) {
      case 'tamil': return tamilSongs;
      case 'telugu': return teluguSongs;
      case 'hindi': return hindiSongs;
      case 'kannada': return kannadaSongs;
      case 'malayalam': return malayalamSongs;
      case 'english': return englishSongs;
      default: return [];
    }
  };

  return (
    <div className="h-full overflow-y-auto pb-32 bg-[#000000]">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Regional Music</h1>
        <p className="text-white/40 text-sm">Explore music from different languages and industries</p>
      </div>

      {/* Language Categories */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Browse by Language</h2>
        <div className="grid grid-cols-2 gap-4">
          {languages.map((lang) => (
            <button
              key={lang.id}
              onClick={() => setSelectedLanguage(selectedLanguage === lang.id ? null : lang.id)}
              className={`relative overflow-hidden rounded-2xl h-40 transition-all ${
                selectedLanguage === lang.id ? 'ring-2 ring-[#FF4E6B]' : ''
              }`}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${lang.bgImage})` }}
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${lang.color} opacity-80`} />

              {/* Content */}
              <div className="relative h-full p-4 flex flex-col justify-between">
                <div className="text-left">
                  <span className="text-4xl mb-2 block">{lang.emoji}</span>
                  <h3 className="text-white font-bold text-xl mb-1">{lang.name}</h3>
                  <p className="text-white/90 text-xs">{lang.industry}</p>
                </div>
                <p className="text-white/80 text-xs text-left">{lang.songs.toLocaleString()} songs</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Language Content */}
      {selectedLanguage && (
        <div className="px-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">
              {languages.find(l => l.id === selectedLanguage)?.name} Hits
            </h2>
            <button className="flex items-center gap-1 text-sm text-[#FF4E6B] font-semibold">
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            {getSongsForLanguage(selectedLanguage).map((song) => (
              <div
                key={song.id}
                onClick={() => onTrackSelect(song)}
                className="group cursor-pointer"
              >
                <div className="relative mb-3 overflow-hidden rounded-lg">
                  <img
                    src={song.albumArt}
                    alt={song.title}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform"
                  />
                  <button className="absolute bottom-2 right-2 w-12 h-12 bg-[#FF4E6B] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-lg">
                    <Play size={20} className="text-white fill-white ml-1" />
                  </button>
                  {song.isLiked && (
                    <div className="absolute top-2 right-2">
                      <Heart size={18} className="text-[#FF4E6B] fill-[#FF4E6B]" />
                    </div>
                  )}
                </div>
                <h3 className="text-white font-medium text-sm truncate mb-1">{song.title}</h3>
                <p className="text-white/40 text-xs truncate mb-1">{song.artist}</p>
                <p className="text-[#727272] text-xs truncate">{song.movie}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Trending Across Languages */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Trending Across All Languages</h2>
        <div className="space-y-3">
          {[
            { ...tamilSongs[0], language: 'Tamil' },
            { ...teluguSongs[0], language: 'Telugu' },
            { ...hindiSongs[0], language: 'Hindi' },
            { ...kannadaSongs[0], language: 'Kannada' },
            { ...malayalamSongs[0], language: 'Malayalam' },
            { ...englishSongs[0], language: 'English' },
          ].map((song, index) => (
            <div
              key={song.id}
              onClick={() => onTrackSelect(song)}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
            >
              <span className="text-white/40 text-lg font-bold w-6">{index + 1}</span>
              <img
                src={song.albumArt}
                alt={song.title}
                className="w-14 h-14 rounded-md"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-medium text-sm truncate">{song.title}</h4>
                <p className="text-white/40 text-xs truncate">{song.artist}</p>
                <p className="text-[#727272] text-xs">{song.language} • {song.movie}</p>
              </div>
              <button className="w-10 h-10 bg-white/10 hover:bg-[#FF4E6B] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                <Play size={16} className="text-white fill-white ml-0.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* New Releases by Language */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">New Releases</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {languages.map((lang) => (
            <div key={lang.id} className="flex-shrink-0 w-48">
              <div
                className="relative h-48 rounded-xl overflow-hidden mb-3 cursor-pointer group"
                onClick={() => setSelectedLanguage(lang.id)}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform"
                  style={{ backgroundImage: `url(${lang.bgImage})` }}
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${lang.color} opacity-70`} />
                <div className="relative h-full p-4 flex flex-col justify-between">
                  <span className="text-3xl">{lang.emoji}</span>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">{lang.name}</h4>
                    <p className="text-white/90 text-xs">New This Week</p>
                  </div>
                </div>
                <button className="absolute bottom-3 right-3 w-10 h-10 bg-[#FF4E6B] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
                  <Play size={18} className="text-white fill-white ml-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
