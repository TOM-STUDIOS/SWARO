import { motion } from "motion/react";
import { Phone, Mail } from "lucide-react";

function GoogleLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}
import { useState } from "react";
import { PhoneLoginModal } from "./auth/PhoneLoginModal";
import { EmailLoginModal } from "./auth/EmailLoginModal";

interface LoginScreenProps {
  onLogin: (user: { name: string; email: string; phone?: string }) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [showTerms, setShowTerms]           = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  const handleGoogleLogin = () => onLogin({ name: "Keerthu", email: "keerthu@gmail.com" });

  const handlePhoneLogin = (u: { name: string; email: string; phone: string }) => {
    setShowPhoneModal(false);
    onLogin(u);
  };

  const handleEmailLogin = (u: { name: string; email: string }) => {
    setShowEmailModal(false);
    onLogin(u);
  };

  return (
    <div className="fixed inset-0 overflow-hidden flex flex-col" style={{ background: "#000" }}>
      {/* Red/pink ambient orbs */}
      {[
        { x: "15%", y: "20%", r: 200, c: "rgba(255,4,54,0.15)" },
        { x: "85%", y: "75%", r: 260, c: "rgba(255,78,107,0.1)" },
        { x: "60%", y: "10%", r: 150, c: "rgba(255,4,54,0.08)" },
      ].map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: orb.x, top: orb.y,
            width: orb.r * 2, height: orb.r * 2,
            marginLeft: -orb.r, marginTop: -orb.r,
            background: `radial-gradient(ellipse, ${orb.c} 0%, transparent 70%)`,
          }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 5 + i * 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
        />
      ))}

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,78,107,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,78,107,1) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative h-full flex flex-col items-center justify-between px-6 pt-20 pb-10">
        {/* Logo */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 20 }}
        >
          <div
            className="absolute rounded-full pointer-events-none"
            style={{ width: 220, height: 220, background: "radial-gradient(ellipse, rgba(255,78,107,0.12) 0%, transparent 70%)" }}
          />
          <motion.h1
            style={{
              fontFamily: '"Oregano", cursive',
              fontSize: "clamp(4rem,20vw,6rem)",
              background: "linear-gradient(154.908deg, #FF0436 0%, #FF4E6B 50%, #FF0436 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.01em",
            }}
            animate={{
              filter: [
                "drop-shadow(0 0 24px rgba(255,78,107,0.5))",
                "drop-shadow(0 0 48px rgba(255,78,107,0.8)) drop-shadow(0 0 80px rgba(255,4,54,0.3))",
                "drop-shadow(0 0 24px rgba(255,78,107,0.5))",
              ],
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            SWARO
          </motion.h1>
          <p className="text-white/35 text-sm tracking-[0.3em] uppercase mt-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Millions of songs. Free.
          </p>
        </motion.div>

        {/* Login buttons */}
        <motion.div
          className="w-full max-w-sm space-y-3"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 180 }}
        >
          <motion.button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-semibold text-sm text-white"
            style={{ background: "linear-gradient(135deg, #FF0436 0%, #FF4E6B 100%)", fontFamily: "'Inter', sans-serif" }}
            whileHover={{ scale: 1.02, boxShadow: "0 0 32px rgba(255,78,107,0.4)" }}
            whileTap={{ scale: 0.97 }}
          >
            <GoogleLogo />
            Continue with Google
          </motion.button>

          <motion.button
            onClick={() => setShowPhoneModal(true)}
            className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-semibold text-sm text-white"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", fontFamily: "'Inter', sans-serif", backdropFilter: "blur(12px)" }}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.97 }}
          >
            <Phone size={20} />
            Continue with Phone
          </motion.button>

          <motion.button
            onClick={() => setShowEmailModal(true)}
            className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-semibold text-sm text-white"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", fontFamily: "'Inter', sans-serif", backdropFilter: "blur(12px)" }}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.97 }}
          >
            <Mail size={20} />
            Continue with Email
          </motion.button>
        </motion.div>

        <motion.p
          className="text-white/30 text-xs text-center px-6 leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          By continuing you agree to SWARO&apos;s{" "}
          <button onClick={() => setShowTerms(true)} className="text-[#FF4E6B] underline">Terms</button>{" "}
          and{" "}
          <button onClick={() => setShowTerms(true)} className="text-[#FF4E6B] underline">Privacy Policy</button>
        </motion.p>
      </div>

      {showPhoneModal && <PhoneLoginModal onClose={() => setShowPhoneModal(false)} onLogin={handlePhoneLogin} />}
      {showEmailModal && <EmailLoginModal onClose={() => setShowEmailModal(false)} onLogin={handleEmailLogin} />}

      {showTerms && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end"
          style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          onClick={() => setShowTerms(false)}
        >
          <motion.div
            className="w-full rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
            style={{ background: "#111" }}
            initial={{ y: "100%" }} animate={{ y: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-white/15 rounded-full mx-auto mb-6" />
            <h2 className="text-white text-xl font-bold mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>Terms & Privacy Policy</h2>
            <div className="text-white/55 text-sm space-y-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              <p>Welcome to SWARO. By using our service, you agree to these terms.</p>
              <h3 className="text-white font-semibold mt-3">Terms of Service</h3>
              <p>1. You must be 13+ to use SWARO.<br />2. You are responsible for account security.<br />3. We may modify terms at any time.</p>
              <h3 className="text-white font-semibold mt-3">Privacy Policy</h3>
              <p>1. We collect data to improve your experience.<br />2. Your data is encrypted and secure.<br />3. We don&apos;t sell personal information.</p>
            </div>
            <button
              onClick={() => setShowTerms(false)}
              className="w-full py-3.5 rounded-2xl font-semibold mt-6 text-sm text-white"
              style={{ background: "linear-gradient(135deg,#FF0436,#FF4E6B)", fontFamily: "'Inter', sans-serif" }}
            >
              Got it
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
