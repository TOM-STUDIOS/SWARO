import { useState, useEffect } from "react";
import { SpotifyHomeScreen } from "./components/spotify-clone/SpotifyHomeScreen";
import { SpotifyNowPlaying } from "./components/spotify-clone/SpotifyNowPlaying";
import { SpotifyMyMusic } from "./components/spotify-clone/SpotifyMyMusic";
import { RegionalMusicScreen } from "./components/RegionalMusicScreen";
import { AdvancedFeaturesHub } from "./components/AdvancedFeaturesHub";
import { SearchScreen } from "./components/SearchScreen";
import { SplashScreen } from "./components/SplashScreen";
import { LoginScreen } from "./components/LoginScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { FontSampler } from "./components/FontSampler";
import { Home, Search, Library, Zap, Settings } from "lucide-react";
import { Track } from "./types";
import { motion } from "motion/react";

// Keep this in sync with the nav bar height below
const NAV_H = 68;

export default function App() {
  const [appStage, setAppStage] = useState<"splash" | "login" | "main" | "fontSampler">("splash");
  const [user, setUser] = useState<{ name: string; email: string; phone?: string } | null>(null);
  const [activeTab, setActiveTab] = useState("home");
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFullPlayer, setShowFullPlayer] = useState(false);
  const [activeAdvancedFeature, setActiveAdvancedFeature] = useState<string | null>(null);

  useEffect(() => {
    if (!isPlaying || !currentTrack) return;
    const interval = setInterval(() => {
      setCurrentTrack((prev) => {
        if (!prev) return prev;
        const next = (prev.progress || 0) + 0.5;
        if (next >= 100) { setIsPlaying(false); return { ...prev, progress: 100 }; }
        return { ...prev, progress: next };
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack]);

  const handleTrackSelect = (track: Track) => {
    setCurrentTrack({ ...track, progress: 0 });
    setIsPlaying(true);
    setShowFullPlayer(true);
  };

  const handleTogglePlay = () => setIsPlaying((p) => !p);

  const handleToggleLike = (track?: Track) => {
    const t = track || currentTrack;
    if (!t) return;
    if (currentTrack?.id === t.id) {
      setCurrentTrack({ ...currentTrack, isLiked: !currentTrack.isLiked });
    }
  };

  const handlePrevious = () => { if (currentTrack) setCurrentTrack({ ...currentTrack, progress: 0 }); };
  const handleNext    = () => { if (currentTrack) setCurrentTrack({ ...currentTrack, progress: 0 }); };

  const handleLogin = (userData: { name: string; email: string; phone?: string }) => {
    setUser(userData);
    setAppStage("main");
  };

  const handleLogout = () => {
    setUser(null); setAppStage("login"); setActiveTab("home");
    setCurrentTrack(null); setIsPlaying(false); setShowFullPlayer(false);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case "home":     return <SpotifyHomeScreen onTrackSelect={handleTrackSelect} userName={user?.name || "Keerthu"} onToggleLike={handleToggleLike} />;
      case "search":   return <SearchScreen onTrackSelect={handleTrackSelect} onToggleLike={handleToggleLike} />;
      case "library":  return <SpotifyMyMusic onTrackSelect={handleTrackSelect} currentTrack={currentTrack} isPlaying={isPlaying} onTogglePlay={handleTogglePlay} />;
      case "regional": return <RegionalMusicScreen onTrackSelect={handleTrackSelect} onToggleLike={handleToggleLike} />;
      case "advanced": return <AdvancedFeaturesHub activeFeature={activeAdvancedFeature} onFeatureChange={setActiveAdvancedFeature} />;
      case "profile":  return user ? <ProfileScreen user={user} onLogout={handleLogout} onTrackSelect={handleTrackSelect} /> : null;
      default:         return <SpotifyHomeScreen onTrackSelect={handleTrackSelect} userName={user?.name || "Keerthu"} />;
    }
  };

  if (appStage === "fontSampler") return <FontSampler />;
  if (appStage === "splash")      return <SplashScreen onComplete={() => setAppStage("login")} />;
  if (appStage === "login")       return <LoginScreen onLogin={handleLogin} />;

  // Features (Zap) then Profile — swapped per user request
  const TABS = [
    { icon: Home,    tab: "home",     label: "Home" },
    { icon: Search,  tab: "search",   label: "Search" },
    { icon: Library, tab: "library",  label: "Library" },
    { icon: Zap,     tab: "advanced", label: "Features" },
    { icon: Settings, tab: "profile",  label: "Settings" },
  ];

  return (
    <div className="w-full h-full relative overflow-hidden" style={{ background: "#000" }}>

      {/* ── SCREEN CONTENT ─────────────────────────────────────────────
          Positioned absolutely so its bottom edge aligns with the TOP
          of the fixed nav bar — content can never slide underneath.     */}
      {!showFullPlayer && (
        <motion.div
          key={activeTab}
          className="absolute inset-x-0 top-0 overflow-hidden"
          style={{ bottom: NAV_H }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {renderScreen()}
        </motion.div>
      )}

      {/* ── FULL-SCREEN PLAYER ──────────────────────────────────────── */}
      {showFullPlayer && currentTrack && (
        <SpotifyNowPlaying
          track={currentTrack}
          isPlaying={isPlaying}
          onTogglePlay={handleTogglePlay}
          onClose={() => setShowFullPlayer(false)}
          onToggleLike={handleToggleLike}
          onPrevious={handlePrevious}
          onNext={handleNext}
          userName={user?.name || "Keerthu"}
        />
      )}

      {/* ── BOTTOM NAV ─────────────────────────────────────────────────
          Always rendered (even when player is open) so the player's
          close button returns to a visible nav state.                   */}
      {!showFullPlayer && (
        <div
          className="fixed bottom-0 left-0 right-0 z-50"
          style={{ height: NAV_H }}
        >
          <div
            className="h-full flex items-center justify-around px-1 max-w-2xl mx-auto"
            style={{
              background: "rgba(0,0,0,0.95)",
              backdropFilter: "blur(32px)",
              borderTop: "1px solid rgba(255,78,107,0.15)",
            }}
          >
            {TABS.map(({ icon: Icon, tab, label }) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="flex flex-col items-center justify-center gap-1 flex-1 py-2 relative"
                >
                  {active && (
                    <motion.span
                      layoutId="navBar"
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] rounded-full"
                      style={{
                        background: "linear-gradient(90deg,#FF0436,#FF4E6B)",
                        boxShadow: "0 0 10px rgba(255,78,107,0.9)",
                      }}
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                  <Icon
                    size={22}
                    strokeWidth={active ? 2.5 : 1.8}
                    style={{ color: active ? "#FF4E6B" : "rgba(255,255,255,0.35)" }}
                  />
                  <span
                    className="text-[10px] font-semibold tracking-wide"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: active ? "#FF4E6B" : "rgba(255,255,255,0.3)",
                    }}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
