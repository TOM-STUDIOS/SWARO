import { motion } from "motion/react";
import {
  ArrowLeft, Search, User, Music2, Lock, Volume2,
  Bell, Smartphone, Download, BarChart2, Megaphone,
  Info, ChevronRight, Crown, X, Check, Globe,
  Moon, Shield, HelpCircle, Share2, LogOut,
} from "lucide-react";
import { useState } from "react";
import { PremiumPaymentModal } from "./profile/PremiumPaymentModal";

interface ProfileScreenProps {
  user: { name: string; email: string; phone?: string };
  onLogout: () => void;
  onTrackSelect?: (track: any) => void;
}

const F  = "'Inter', sans-serif";
const FB = "'Montserrat', sans-serif";

/* ── generic bottom-sheet ── */
function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end"
      style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full rounded-t-3xl max-h-[85vh] overflow-y-auto"
        style={{ background: "#141414" }}
        initial={{ y: "100%" }} animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-white/15 rounded-full mx-auto mt-3 mb-1" />
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
          <h2 className="text-white font-bold text-base" style={{ fontFamily: FB }}>{title}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.08)" }}>
            <X size={16} className="text-white" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </motion.div>
    </motion.div>
  );
}

/* ── radio-row ── */
function RadioRow({ label, selected, onSelect }: { label: string; selected: boolean; onSelect: () => void }) {
  return (
    <button onClick={onSelect} className="w-full flex items-center justify-between py-3.5 border-b border-white/6">
      <span className="text-white text-sm" style={{ fontFamily: F }}>{label}</span>
      {selected && <Check size={18} style={{ color: "#FF4E6B" }} />}
    </button>
  );
}

/* ── toggle row ── */
function ToggleRow({ label, sub, value, onToggle }: { label: string; sub?: string; value: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between py-3.5 border-b border-white/6">
      <div>
        <p className="text-white text-sm font-medium" style={{ fontFamily: F }}>{label}</p>
        {sub && <p className="text-white/40 text-xs mt-0.5" style={{ fontFamily: F }}>{sub}</p>}
      </div>
      <button
        onClick={onToggle}
        className="w-11 h-6 rounded-full relative flex-shrink-0 transition-colors"
        style={{ background: value ? "#FF4E6B" : "rgba(255,255,255,0.2)" }}
      >
        <motion.div
          className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow"
          animate={{ left: value ? "calc(100% - 22px)" : "2px" }}
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
        />
      </button>
    </div>
  );
}

export function ProfileScreen({ user, onLogout }: ProfileScreenProps) {
  const [showPayment,  setShowPayment]  = useState(false);
  const [showPremium,  setShowPremium]  = useState(false);
  const [activeSheet,  setActiveSheet]  = useState<string | null>(null);

  // Settings state
  const [audioQuality, setAudioQuality]     = useState("High");
  const [dlQuality,    setDlQuality]        = useState("Very High");
  const [language,     setLanguage]         = useState("English");
  const [autoplay,     setAutoplay]         = useState(true);
  const [gapless,      setGapless]          = useState(true);
  const [privateSession, setPrivateSession] = useState(false);
  const [publicPlaylists, setPublicPlaylists] = useState(true);
  const [pushNotif,    setPushNotif]        = useState(true);
  const [emailNotif,   setEmailNotif]       = useState(false);
  const [dataSaver,    setDataSaver]        = useState(false);
  const [dlOverCell,   setDlOverCell]       = useState(false);
  const [tailoredAds,  setTailoredAds]     = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const close = () => setActiveSheet(null);

  type Row = { icon: React.ElementType; title: string; subtitle: string; sheet: string; highlight?: boolean };

  const sections: Row[][] = [
    [
      { icon: User,  title: "Account",   subtitle: `${user.email} · Manage account`, sheet: "account" },
      { icon: Crown, title: "Premium",   subtitle: "Get ad-free music + downloads",  sheet: "premium", highlight: true },
    ],
    [
      { icon: Music2,     title: "Content and display",     subtitle: `Canvas · ${language}`, sheet: "content" },
      { icon: Lock,       title: "Privacy and social",      subtitle: `${privateSession ? "Private" : "Public"} session · ${publicPlaylists ? "Public" : "Private"} playlists`, sheet: "privacy" },
      { icon: Volume2,    title: "Playback",                subtitle: `${gapless ? "Gapless" : "Normal"} · Autoplay ${autoplay ? "on" : "off"}`, sheet: "playback" },
      { icon: Bell,       title: "Notifications",           subtitle: `Push ${pushNotif ? "on" : "off"} · Email ${emailNotif ? "on" : "off"}`, sheet: "notifications" },
      { icon: Smartphone, title: "Apps and devices",        subtitle: "Connect · External control", sheet: "devices" },
      { icon: Download,   title: "Data-saving and offline", subtitle: `Data Saver ${dataSaver ? "on" : "off"} · ${dlQuality} downloads`, sheet: "datasaving" },
      { icon: BarChart2,  title: "Media quality",           subtitle: `Streaming: ${audioQuality} · Download: ${dlQuality}`, sheet: "quality" },
      { icon: Megaphone,  title: "Advertisements",          subtitle: `Tailored ads ${tailoredAds ? "on" : "off"}`, sheet: "ads" },
      { icon: Info,       title: "About and support",       subtitle: "Version 1.0.0 · Privacy Policy", sheet: "about" },
    ],
  ];

  return (
    <div className="h-full flex flex-col overflow-hidden" style={{ background: "#000" }}>

      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-4 flex-shrink-0">
        <button className="w-9 h-9 flex items-center justify-center rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
          <ArrowLeft size={20} className="text-white" />
        </button>
        <h1 className="text-white font-bold text-lg" style={{ fontFamily: FB }}>Settings</h1>
        <button className="w-9 h-9 flex items-center justify-center rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
          <Search size={18} className="text-white" />
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-8">
        {sections.map((group, gi) => (
          <div key={gi} className={gi > 0 ? "mt-6" : ""}>
            {group.map((row, ri) => (
              <motion.button
                key={ri}
                onClick={() => row.sheet === "premium" ? setShowPremium(true) : setActiveSheet(row.sheet)}
                className="w-full flex items-center gap-4 px-5 py-4 text-left"
                whileTap={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              >
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: row.highlight ? "rgba(255,78,107,0.15)" : "rgba(255,255,255,0.08)" }}>
                  <row.icon size={18} style={{ color: row.highlight ? "#FF4E6B" : "rgba(255,255,255,0.7)" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ fontFamily: FB, color: row.highlight ? "#FF4E6B" : "#fff" }}>
                    {row.title}
                  </p>
                  <p className="text-xs truncate mt-0.5" style={{ fontFamily: F, color: "rgba(255,255,255,0.4)" }}>
                    {row.subtitle}
                  </p>
                </div>
                <ChevronRight size={16} style={{ color: "rgba(255,255,255,0.2)", flexShrink: 0 }} />
              </motion.button>
            ))}
          </div>
        ))}

        <div className="mx-5 mt-8 mb-6 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />

        <div className="flex justify-center px-5">
          <motion.button
            onClick={() => setShowLogoutConfirm(true)}
            className="px-14 py-3 rounded-full text-white font-semibold text-sm"
            style={{ fontFamily: FB, border: "1px solid rgba(255,255,255,0.3)", background: "transparent" }}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
            whileTap={{ scale: 0.97 }}
          >
            Log out
          </motion.button>
        </div>

        <p className="text-center text-white/20 text-xs mt-6" style={{ fontFamily: F }}>SWARO v1.0.0</p>
      </div>

      {/* ── ACCOUNT SHEET ── */}
      {activeSheet === "account" && (
        <Sheet title="Account" onClose={close}>
          <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/8">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-white"
              style={{ background: "linear-gradient(135deg,#FF0436,#FF4E6B)", fontFamily: FB }}>
              {user.name[0].toUpperCase()}
            </div>
            <div>
              <p className="text-white font-bold" style={{ fontFamily: FB }}>{user.name}</p>
              <p className="text-white/50 text-sm" style={{ fontFamily: F }}>{user.email}</p>
              {user.phone && <p className="text-white/40 text-xs mt-0.5" style={{ fontFamily: F }}>{user.phone}</p>}
            </div>
          </div>
          {[
            { label: "Edit profile", icon: User },
            { label: "Change email", icon: User },
            { label: "Change password", icon: Lock },
            { label: "Manage subscription", icon: Crown },
            { label: "Close account", icon: X, danger: true },
          ].map(({ label, icon: Icon, danger }) => (
            <button key={label} className="w-full flex items-center gap-3 py-3.5 border-b border-white/6"
              onClick={() => alert(`${label} — coming soon`)}>
              <Icon size={16} style={{ color: danger ? "#ff4d6a" : "rgba(255,255,255,0.5)" }} />
              <span className="text-sm" style={{ fontFamily: F, color: danger ? "#ff4d6a" : "#fff" }}>{label}</span>
            </button>
          ))}
        </Sheet>
      )}

      {/* ── CONTENT & DISPLAY SHEET ── */}
      {activeSheet === "content" && (
        <Sheet title="Content and display" onClose={close}>
          <p className="text-white/40 text-xs uppercase tracking-widest mb-3" style={{ fontFamily: F }}>Language for music</p>
          {["English", "Tamil", "Telugu", "Hindi", "Kannada", "Malayalam"].map(lang => (
            <RadioRow key={lang} label={lang} selected={language === lang} onSelect={() => setLanguage(lang)} />
          ))}
          <p className="text-white/40 text-xs uppercase tracking-widest mt-5 mb-3" style={{ fontFamily: F }}>Canvas</p>
          <ToggleRow label="Show Canvas" sub="Animated album art on Now Playing" value={true} onToggle={() => {}} />
        </Sheet>
      )}

      {/* ── PRIVACY SHEET ── */}
      {activeSheet === "privacy" && (
        <Sheet title="Privacy and social" onClose={close}>
          <ToggleRow label="Private session" sub="Don't show your listening activity" value={privateSession} onToggle={() => setPrivateSession(p => !p)} />
          <ToggleRow label="Public playlists" sub="Let others see your playlists" value={publicPlaylists} onToggle={() => setPublicPlaylists(p => !p)} />
          <ToggleRow label="Listening activity" sub="Share what you're playing with followers" value={true} onToggle={() => {}} />
          <button className="w-full flex items-center gap-3 py-3.5 border-b border-white/6 mt-2"
            onClick={() => alert("Download your personal data — coming soon")}>
            <Download size={16} className="text-white/50" />
            <span className="text-white text-sm" style={{ fontFamily: F }}>Download your data</span>
          </button>
        </Sheet>
      )}

      {/* ── PLAYBACK SHEET ── */}
      {activeSheet === "playback" && (
        <Sheet title="Playback" onClose={close}>
          <ToggleRow label="Gapless playback" sub="Remove silence between tracks" value={gapless} onToggle={() => setGapless(p => !p)} />
          <ToggleRow label="Autoplay" sub="Continue playing similar songs when queue ends" value={autoplay} onToggle={() => setAutoplay(p => !p)} />
          <ToggleRow label="Normalize volume" sub="Set same volume level for all tracks" value={true} onToggle={() => {}} />
          <ToggleRow label="Audio crossfade" sub="Smooth transitions between songs" value={false} onToggle={() => {}} />
          <p className="text-white/40 text-xs uppercase tracking-widest mt-5 mb-3" style={{ fontFamily: F }}>Equalizer</p>
          <button className="w-full flex items-center gap-3 py-3.5 border-b border-white/6"
            onClick={() => alert("Equalizer — coming soon")}>
            <BarChart2 size={16} className="text-white/50" />
            <span className="text-white text-sm" style={{ fontFamily: F }}>Open equalizer</span>
          </button>
        </Sheet>
      )}

      {/* ── NOTIFICATIONS SHEET ── */}
      {activeSheet === "notifications" && (
        <Sheet title="Notifications" onClose={close}>
          <p className="text-white/40 text-xs uppercase tracking-widest mb-3" style={{ fontFamily: F }}>Push notifications</p>
          <ToggleRow label="Push notifications" sub="New releases, recommendations" value={pushNotif} onToggle={() => setPushNotif(p => !p)} />
          <ToggleRow label="New releases" sub="Artists you follow release new music" value={true} onToggle={() => {}} />
          <ToggleRow label="Friend activity" sub="When friends follow you or share tracks" value={false} onToggle={() => {}} />
          <p className="text-white/40 text-xs uppercase tracking-widest mt-5 mb-3" style={{ fontFamily: F }}>Email</p>
          <ToggleRow label="Email notifications" sub="Weekly recommendations, news" value={emailNotif} onToggle={() => setEmailNotif(p => !p)} />
        </Sheet>
      )}

      {/* ── APPS & DEVICES SHEET ── */}
      {activeSheet === "devices" && (
        <Sheet title="Apps and devices" onClose={close}>
          <p className="text-white/40 text-xs uppercase tracking-widest mb-3" style={{ fontFamily: F }}>Connected devices</p>
          <div className="rounded-xl p-4 mb-4" style={{ background: "rgba(255,255,255,0.05)" }}>
            <p className="text-white font-medium text-sm" style={{ fontFamily: F }}>This device</p>
            <p className="text-white/40 text-xs mt-0.5" style={{ fontFamily: F }}>Web Browser · Active now</p>
          </div>
          {[
            { label: "Connect to a device", icon: Smartphone },
            { label: "SWARO Connect", icon: Globe },
            { label: "External control apps", icon: Shield },
          ].map(({ label, icon: Icon }) => (
            <button key={label} className="w-full flex items-center gap-3 py-3.5 border-b border-white/6"
              onClick={() => alert(`${label} — coming soon`)}>
              <Icon size={16} className="text-white/50" />
              <span className="text-white text-sm" style={{ fontFamily: F }}>{label}</span>
              <ChevronRight size={14} className="text-white/25 ml-auto" />
            </button>
          ))}
        </Sheet>
      )}

      {/* ── DATA SAVING SHEET ── */}
      {activeSheet === "datasaving" && (
        <Sheet title="Data-saving and offline" onClose={close}>
          <ToggleRow label="Data Saver" sub="Reduces streaming quality to save data" value={dataSaver} onToggle={() => setDataSaver(p => !p)} />
          <ToggleRow label="Download over cellular" sub="Use mobile data to download songs" value={dlOverCell} onToggle={() => setDlOverCell(p => !p)} />
          <p className="text-white/40 text-xs uppercase tracking-widest mt-5 mb-3" style={{ fontFamily: F }}>Storage</p>
          <button className="w-full flex items-center gap-3 py-3.5 border-b border-white/6"
            onClick={() => alert("Clear cache — coming soon")}>
            <Download size={16} className="text-white/50" />
            <span className="text-white text-sm" style={{ fontFamily: F }}>Clear cache (42 MB)</span>
          </button>
        </Sheet>
      )}

      {/* ── QUALITY SHEET ── */}
      {activeSheet === "quality" && (
        <Sheet title="Media quality" onClose={close}>
          <p className="text-white/40 text-xs uppercase tracking-widest mb-3" style={{ fontFamily: F }}>Wi-Fi streaming quality</p>
          {["Automatic", "Low (24 kbps)", "Normal (96 kbps)", "High (160 kbps)", "Very High (320 kbps)"].map(q => (
            <RadioRow key={q} label={q} selected={audioQuality === q.split(" ")[0]} onSelect={() => setAudioQuality(q.split(" ")[0])} />
          ))}
          <p className="text-white/40 text-xs uppercase tracking-widest mt-5 mb-3" style={{ fontFamily: F }}>Download quality</p>
          {["Normal", "High", "Very High"].map(q => (
            <RadioRow key={q} label={q} selected={dlQuality === q} onSelect={() => setDlQuality(q)} />
          ))}
        </Sheet>
      )}

      {/* ── ADS SHEET ── */}
      {activeSheet === "ads" && (
        <Sheet title="Advertisements" onClose={close}>
          <ToggleRow label="Tailored ads" sub="Use your listening data to personalise ads" value={tailoredAds} onToggle={() => setTailoredAds(p => !p)} />
          <p className="text-white/40 text-xs mt-4 leading-relaxed" style={{ fontFamily: F }}>
            Ads help us keep SWARO free. Tailored ads use your listening habits to show more relevant content.
          </p>
        </Sheet>
      )}

      {/* ── ABOUT SHEET ── */}
      {activeSheet === "about" && (
        <Sheet title="About and support" onClose={close}>
          <div className="text-center mb-6">
            <p className="text-white font-bold text-lg" style={{ fontFamily: FB }}>SWARO</p>
            <p className="text-white/40 text-sm mt-1" style={{ fontFamily: F }}>Version 1.0.0</p>
          </div>
          {[
            { label: "Privacy Policy",   icon: Shield },
            { label: "Terms of Service", icon: Info },
            { label: "Help & Support",   icon: HelpCircle },
            { label: "Share SWARO",      icon: Share2 },
          ].map(({ label, icon: Icon }) => (
            <button key={label} className="w-full flex items-center gap-3 py-3.5 border-b border-white/6"
              onClick={() => label === "Share SWARO"
                ? navigator.share?.({ title: "SWARO Music", url: window.location.href }) ?? alert("Share SWARO with friends!")
                : alert(`${label} — coming soon`)}>
              <Icon size={16} className="text-white/50" />
              <span className="text-white text-sm" style={{ fontFamily: F }}>{label}</span>
              <ChevronRight size={14} className="text-white/25 ml-auto" />
            </button>
          ))}
        </Sheet>
      )}

      {/* ── PREMIUM MODAL ── */}
      {showPremium && (
        <motion.div className="fixed inset-0 z-50 flex items-end"
          style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          onClick={() => setShowPremium(false)}>
          <motion.div className="w-full rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto"
            style={{ background: "#141414" }}
            initial={{ y: "100%" }} animate={{ y: 0 }}
            onClick={e => e.stopPropagation()}>
            <div className="w-10 h-1 bg-white/15 rounded-full mx-auto mb-6" />
            <div className="flex flex-col items-center mb-6">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-3"
                style={{ background: "linear-gradient(135deg,#FF0436,#FF4E6B)" }}>
                <Crown size={28} className="text-white" />
              </div>
              <h2 className="text-white text-2xl font-black text-center" style={{ fontFamily: FB }}>SWARO Premium</h2>
              <p className="text-white/50 text-sm text-center mt-1" style={{ fontFamily: F }}>Unlock the ultimate experience</p>
            </div>
            <div className="space-y-3 mb-6">
              {["Ad-free music","Unlimited downloads","320 kbps audio","Offline playback","Unlimited skips"].map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(255,78,107,0.2)", border: "1px solid #FF4E6B" }}>
                    <Check size={11} style={{ color: "#FF4E6B" }} />
                  </div>
                  <span className="text-white text-sm" style={{ fontFamily: F }}>{f}</span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl p-4 mb-5 text-center"
              style={{ background: "rgba(255,78,107,0.1)", border: "1px solid rgba(255,78,107,0.2)" }}>
              <div className="flex items-baseline justify-center gap-1 mb-0.5">
                <span className="text-white text-3xl font-black" style={{ fontFamily: FB }}>₹119</span>
                <span className="text-white/50 text-sm" style={{ fontFamily: F }}>/month</span>
              </div>
              <p className="text-white/40 text-xs" style={{ fontFamily: F }}>or ₹1199/year · Save 17%</p>
            </div>
            <button onClick={() => { setShowPremium(false); setShowPayment(true); }}
              className="w-full py-4 rounded-2xl text-white font-bold text-base mb-3"
              style={{ background: "linear-gradient(135deg,#FF0436,#FF4E6B)", fontFamily: FB }}>
              Get Premium
            </button>
            <button onClick={() => setShowPremium(false)}
              className="w-full text-white/40 py-2 text-sm" style={{ fontFamily: F }}>
              Maybe later
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* ── LOG OUT CONFIRM ── */}
      {showLogoutConfirm && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center px-6"
          style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          onClick={() => setShowLogoutConfirm(false)}>
          <motion.div className="w-full max-w-sm rounded-3xl p-6"
            style={{ background: "#141414" }}
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            onClick={e => e.stopPropagation()}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(255,77,106,0.15)" }}>
              <LogOut size={22} style={{ color: "#ff4d6a" }} />
            </div>
            <h3 className="text-white font-bold text-lg text-center mb-2" style={{ fontFamily: FB }}>Log out of SWARO?</h3>
            <p className="text-white/40 text-sm text-center mb-6" style={{ fontFamily: F }}>You'll need to log in again to listen to music.</p>
            <button onClick={onLogout}
              className="w-full py-3.5 rounded-2xl text-white font-bold mb-3"
              style={{ background: "#ff4d6a", fontFamily: FB }}>
              Log out
            </button>
            <button onClick={() => setShowLogoutConfirm(false)}
              className="w-full py-3.5 rounded-2xl text-white font-semibold"
              style={{ background: "rgba(255,255,255,0.08)", fontFamily: F }}>
              Cancel
            </button>
          </motion.div>
        </motion.div>
      )}

      {showPayment && <PremiumPaymentModal onClose={() => setShowPayment(false)} />}
    </div>
  );
}
