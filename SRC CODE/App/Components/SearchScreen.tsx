import { Search, Mic, X, Heart, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { Track } from "../types";
import { tamilSongs } from "../data/tamilSongs";
import { teluguSongs } from "../data/teluguSongs";
import { hindiSongs } from "../data/hindiSongs";
import { kannadaSongs } from "../data/kannadaSongs";
import { malayalamSongs } from "../data/malayalamSongs";
import { englishSongs } from "../data/englishSongs";

interface SearchScreenProps {
  onTrackSelect: (track: Track) => void;
  onToggleLike?: (track: Track) => void;
}

const FONT = "'Inter', sans-serif";
const FONT_BOLD = "'Montserrat', sans-serif";
const SURFACE = "rgba(255,255,255,0.05)";
const ACCENT = "#FF4E6B";

// 10 genres — EDM and Jazz removed
const genres = [
  { id: 1,  name: "Tamil",     emoji: "🎬", gradient: "linear-gradient(135deg,#c0392b,#e74c3c)", subtitle: "Kollywood Hits" },
  { id: 2,  name: "Telugu",    emoji: "🎭", gradient: "linear-gradient(135deg,#1a53a0,#7b5cff)", subtitle: "Tollywood Music" },
  { id: 3,  name: "Hindi",     emoji: "🎪", gradient: "linear-gradient(135deg,#f39c12,#e74c3c)", subtitle: "Bollywood Songs" },
  { id: 4,  name: "Kannada",   emoji: "🎵", gradient: "linear-gradient(135deg,#16a085,#2ecc71)", subtitle: "Sandalwood Tracks" },
  { id: 5,  name: "Malayalam", emoji: "🎼", gradient: "linear-gradient(135deg,#2c3e91,#3498db)", subtitle: "Mollywood Melodies" },
  { id: 6,  name: "English",   emoji: "🎸", gradient: "linear-gradient(135deg,#8e44ad,#c0392b)", subtitle: "International Hits" },
  { id: 7,  name: "Pop",       emoji: "💿", gradient: "linear-gradient(135deg,#e91e8c,#ff6b6b)", subtitle: "Top Charts" },
  { id: 8,  name: "Rock",      emoji: "🤘", gradient: "linear-gradient(135deg,#c0392b,#7f1d1d)", subtitle: "Rock Anthems" },
  { id: 9,  name: "Classical", emoji: "🎻", gradient: "linear-gradient(135deg,#2c3e91,#6c3483)", subtitle: "Orchestra & More" },
  { id: 10, name: "Podcast",   emoji: "🎙️", gradient: "linear-gradient(135deg,#27ae60,#16a085)", subtitle: "Listen & Learn" },
];

const allSongsByLanguage: Record<string, Track[]> = {
  Tamil: tamilSongs,
  Telugu: teluguSongs,
  Hindi: hindiSongs,
  Kannada: kannadaSongs,
  Malayalam: malayalamSongs,
  English: englishSongs,
};

export function SearchScreen({ onTrackSelect, onToggleLike }: SearchScreenProps) {
  const [searchQuery, setSearchQuery]     = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const allSongs = Object.values(allSongsByLanguage).flat();
  const [likedMap, setLikedMap] = useState<Record<number, boolean>>(
    Object.fromEntries(allSongs.map(t => [t.id, t.isLiked]))
  );

  const handleToggleLike = (track: Track) => {
    setLikedMap(prev => ({ ...prev, [track.id]: !prev[track.id] }));
    onToggleLike?.(track);
  };

  const getResults = (): Track[] => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return allSongs.filter(t =>
        t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)
      );
    }
    if (selectedGenre && allSongsByLanguage[selectedGenre]) return allSongsByLanguage[selectedGenre];
    if (selectedGenre) return allSongs.slice(0, 15);
    return [];
  };

  const results = getResults();
  const fmt = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div className="h-full overflow-y-auto scrollbar-hide pb-6" style={{ background: "#000" }}>

      {/* Sticky search header */}
      <div className="sticky top-0 z-10 px-4 pt-6 pb-3" style={{ background: "rgba(0,0,0,0.95)", backdropFilter: "blur(20px)" }}>
        <div className="flex items-center gap-2">
          {selectedGenre && (
            <motion.button
              onClick={() => setSelectedGenre(null)}
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: SURFACE }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowLeft size={18} className="text-white" />
            </motion.button>
          )}
          <div className="relative flex-1" style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10 }}>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setSelectedGenre(null); }}
              placeholder="Artists, songs, or podcasts"
              className="w-full bg-transparent text-white pl-9 pr-10 py-2.5 text-sm placeholder-white/30 focus:outline-none"
              style={{ fontFamily: FONT }}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-9 top-1/2 -translate-y-1/2">
                <X size={14} className="text-white/40" />
              </button>
            )}
            <button className="absolute right-3 top-1/2 -translate-y-1/2">
              <Mic size={16} className="text-white/40" />
            </button>
          </div>
        </div>

        {selectedGenre && (
          <motion.h2
            className="text-white text-xl font-bold mt-3"
            style={{ fontFamily: FONT_BOLD }}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {selectedGenre}
          </motion.h2>
        )}
      </div>

      {/* Results */}
      {searchQuery || selectedGenre ? (
        <div className="px-4 pt-1">
          {results.length > 0 ? (
            <>
              <p className="text-white/35 text-xs mb-3" style={{ fontFamily: FONT }}>
                {results.length} result{results.length !== 1 ? "s" : ""}
              </p>
              <div className="space-y-1">
                {results.map((track, i) => (
                  <motion.div
                    key={track.id}
                    className="flex items-center gap-3 py-2 px-2 rounded-xl cursor-pointer"
                    style={{ backgroundColor: "rgba(255,255,255,0)" }}
                    whileHover={{ backgroundColor: "rgba(255,255,255,0.04)" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.01 }}
                  >
                    <img
                      src={track.albumArt}
                      alt={track.title}
                      className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
                      onClick={() => onTrackSelect(track)}
                    />
                    <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onTrackSelect(track)}>
                      <p className="text-white text-sm font-medium truncate" style={{ fontFamily: FONT }}>{track.title}</p>
                      <p className="text-white/40 text-xs truncate" style={{ fontFamily: FONT }}>{track.artist}</p>
                    </div>
                    <span className="text-white/25 text-xs tabular-nums mr-1" style={{ fontFamily: FONT }}>{fmt(track.duration)}</span>
                    <motion.button
                      onClick={() => handleToggleLike(track)}
                      className="p-1.5 flex-shrink-0"
                      whileTap={{ scale: 0.75 }}
                    >
                      <Heart size={16} className={likedMap[track.id] ? "fill-[#FF4E6B] text-[#FF4E6B]" : "text-white/30"} />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-white/40 text-base" style={{ fontFamily: FONT }}>No results found</p>
              <p className="text-white/20 text-sm mt-1" style={{ fontFamily: FONT }}>Try different keywords</p>
            </div>
          )}
        </div>
      ) : (
        <div className="px-4">
          <h2 className="text-white font-bold text-base mb-4 pt-1" style={{ fontFamily: FONT_BOLD }}>Browse Categories</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {genres.map((g, i) => (
              <motion.button
                key={g.id}
                onClick={() => setSelectedGenre(g.name)}
                className="relative h-24 rounded-xl overflow-hidden text-left"
                style={{ background: g.gradient }}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.035 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.2)" }} />
                <div className="relative z-10 p-3 h-full flex flex-col justify-between">
                  <h3 className="text-white text-sm font-bold" style={{ fontFamily: FONT_BOLD }}>{g.name}</h3>
                  <div className="flex items-end justify-between">
                    <p className="text-white/70 text-[11px]" style={{ fontFamily: FONT }}>{g.subtitle}</p>
                    <span className="text-2xl opacity-80">{g.emoji}</span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
