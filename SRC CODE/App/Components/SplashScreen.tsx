import { motion } from "motion/react";
import { useEffect } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

const STARS = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 1.8 + 0.4,
  delay: Math.random() * 3,
  dur: Math.random() * 2 + 1.8,
}));

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const t = setTimeout(onComplete, 3000);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ background: "#000" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {STARS.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0.08, 0.7, 0.08] }}
          transition={{ duration: s.dur, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
        />
      ))}

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 25% 40%, rgba(255,4,54,0.18) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 75% 65%, rgba(255,78,107,0.14) 0%, transparent 70%)",
        }}
      />

      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ width: 340, height: 340, background: "radial-gradient(ellipse, rgba(255,78,107,0.16) 0%, transparent 70%)" }}
        animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Only SWARO text */}
      <motion.h1
        style={{
          fontFamily: '"Oregano", cursive',
          fontSize: "clamp(5rem, 22vw, 7rem)",
          background: "linear-gradient(154.908deg, #FF0436 0%, #FF4E6B 50%, #FF0436 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 0 60px rgba(255,78,107,0.7)) drop-shadow(0 0 120px rgba(255,4,54,0.35))",
          letterSpacing: "-0.01em",
        }}
        initial={{ opacity: 0, y: 30, scale: 0.85 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          filter: [
            "drop-shadow(0 0 40px rgba(255,78,107,0.6)) drop-shadow(0 0 80px rgba(255,4,54,0.25))",
            "drop-shadow(0 0 80px rgba(255,78,107,0.9)) drop-shadow(0 0 140px rgba(255,4,54,0.45))",
            "drop-shadow(0 0 40px rgba(255,78,107,0.6)) drop-shadow(0 0 80px rgba(255,4,54,0.25))",
          ],
        }}
        transition={{
          opacity: { duration: 0.6, delay: 0.2 },
          y: { type: "spring", stiffness: 180, damping: 18, delay: 0.2 },
          scale: { type: "spring", stiffness: 180, damping: 18, delay: 0.2 },
          filter: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
        }}
      >
        SWARO
      </motion.h1>
    </motion.div>
  );
}
