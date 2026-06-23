import { motion } from 'motion/react';

const fonts = [
  { name: 'Monoton', family: '"Monoton", sans-serif', desc: 'Retro neon style' },
  { name: 'Shrikhand', family: '"Shrikhand", sans-serif', desc: 'Thick rounded curves' },
  { name: 'Rubik Wet Paint', family: '"Rubik Wet Paint", sans-serif', desc: 'Dripping paint effect' },
  { name: 'Faster One', family: '"Faster One", sans-serif', desc: 'Racing speed lines' },
  { name: 'Modak', family: '"Modak", sans-serif', desc: 'Super chunky bubble' },
  { name: 'Chango', family: '"Chango", sans-serif', desc: 'Playful and rounded' },
  { name: 'Bungee Shade', family: '"Bungee Shade", sans-serif', desc: '3D shadow effect' },
  { name: 'Kavoon', family: '"Kavoon", sans-serif', desc: 'Bold cartoon style' },
  { name: 'Fredoka One', family: '"Fredoka One", sans-serif', desc: 'Round and bubbly' },
  { name: 'Bungee', family: '"Bungee", sans-serif', desc: 'Bold geometric' },
  { name: 'Ultra', family: '"Ultra", serif', desc: 'Thick serif style' },
  { name: 'Righteous', family: '"Righteous", sans-serif', desc: 'Rounded heavy' },
  { name: 'Titan One', family: '"Titan One", sans-serif', desc: 'Chunky playful' },
  { name: 'Passion One', family: '"Passion One", sans-serif', desc: 'Extra bold condensed' },
];

export function FontSampler() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#000000] via-[#111111] to-[#000000] p-8 overflow-y-auto">
      <h2 className="text-white text-2xl mb-8 text-center">Choose Your Font</h2>
      <div className="space-y-8 max-w-4xl mx-auto">
        {fonts.map((font, index) => (
          <motion.div
            key={font.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/5 backdrop-blur-xl rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-white/60 text-sm">{font.name}</p>
              <p className="text-white/40 text-xs">{font.desc}</p>
            </div>
            <h1
              className="text-6xl bg-gradient-to-r from-[#a8e6a0] via-[#FF4E6B] to-[#dff573] bg-clip-text text-transparent"
              style={{
                fontFamily: font.family,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 900,
              }}
            >
              SWARO
            </h1>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
