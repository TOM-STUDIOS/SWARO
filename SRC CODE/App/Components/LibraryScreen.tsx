import { Grid3x3, List, ArrowUpDown, Plus, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Playlist } from '../types';
import { SmartPlaylistWorkflow } from './workflows/SmartPlaylistWorkflow';

export function LibraryScreen() {
  const [activeFilter, setActiveFilter] = useState('Playlists');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showSmartPlaylist, setShowSmartPlaylist] = useState(false);

  const filters = ['Playlists', 'Albums', 'Artists', 'Downloaded', 'Local Files'];

  const playlists: Playlist[] = [
    { id: 1, title: 'Liked Songs', description: '342 songs', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop', isLiked: true },
    { id: 2, title: 'Chill Vibes', description: '48 songs', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
    { id: 3, title: 'Workout Mix', description: '76 songs', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=300&h=300&fit=crop' },
    { id: 4, title: 'Jazz Collection', description: '124 songs', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop' },
    { id: 5, title: 'Road Trip', description: '92 songs', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
    { id: 6, title: 'Study Session', description: '56 songs', image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop' },
  ];

  return (
    <>
      {showSmartPlaylist && (
        <SmartPlaylistWorkflow onClose={() => setShowSmartPlaylist(false)} />
      )}
    <div className="h-full overflow-y-auto pb-32 bg-gradient-to-b from-[#000000] via-[#111111] to-[#000000]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-gradient-to-b from-[#000000] to-transparent px-6 pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-white">Your Library</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setShowSmartPlaylist(true)}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 rounded-lg transition-opacity flex items-center gap-2"
            >
              <Sparkles size={18} className="text-white" />
              <span className="text-white text-sm font-semibold">Smart Playlist</span>
            </button>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <Plus size={24} className="text-white" />
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-4">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === filter
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-white hover:bg-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Sort and View Controls */}
        <div className="flex items-center justify-between">
          <button className="flex items-center gap-2 text-sm text-[#B3B3B3] hover:text-white transition-colors">
            <ArrowUpDown size={16} />
            <span>Sort: Recent</span>
          </button>
          <div className="flex gap-1">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'list' ? 'bg-white/10 text-white' : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              <List size={20} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              <Grid3x3 size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-4">
            {playlists.map((playlist) => (
              <div
                key={playlist.id}
                className="group cursor-pointer"
              >
                <div className="relative mb-3">
                  <img
                    src={playlist.image}
                    alt={playlist.title}
                    className="w-full aspect-square rounded-lg object-cover"
                  />
                  {playlist.isLiked && (
                    <div className="absolute top-3 left-3 bg-gradient-to-br from-purple-600 to-blue-600 px-3 py-1 rounded-full">
                      <span className="text-xs font-semibold text-white">♡ Liked</span>
                    </div>
                  )}
                </div>
                <h3 className="text-sm font-semibold text-white truncate mb-1">
                  {playlist.title}
                </h3>
                <p className="text-xs text-[#B3B3B3] truncate">
                  {playlist.description}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {playlists.map((playlist) => (
              <div
                key={playlist.id}
                className="flex items-center gap-4 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
              >
                <img
                  src={playlist.image}
                  alt={playlist.title}
                  className="w-14 h-14 rounded-md"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-white truncate mb-1">
                    {playlist.title}
                  </h3>
                  <p className="text-xs text-[#B3B3B3] truncate">
                    Playlist • {playlist.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </>
  );
}
