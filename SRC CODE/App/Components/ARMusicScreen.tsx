import { Camera, Maximize, Music2, Sparkles, Wand2, Scan, Globe, Map } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function ARMusicScreen() {
  const [arMode, setArMode] = useState<string | null>(null);

  const arExperiences = [
    {
      id: 'live-concert',
      title: 'Holographic Concert',
      description: 'Life-size artist performance in your room',
      icon: Music2,
      gradient: 'from-purple-600 to-pink-600',
      features: [
        'Real-time motion capture streaming',
        'Multi-angle camera control',
        'Interactive stage positioning',
        'Virtual meet & greet backstage'
      ],
      tech: 'Volumetric video + LiDAR mapping'
    },
    {
      id: 'lyrics-ar',
      title: 'Floating Lyrics Universe',
      description: '3D lyrics orbit around you as you move',
      icon: Sparkles,
      gradient: 'from-blue-600 to-cyan-600',
      features: [
        'Lyrics follow your gaze',
        'Word-by-word highlighting',
        'Translation bubbles',
        'Karaoke mode with scoring'
      ],
      tech: 'ARKit/ARCore + Eye tracking'
    },
    {
      id: 'music-scanner',
      title: 'World Sound Scanner',
      description: 'Point at objects to hear their musical interpretation',
      icon: Scan,
      gradient: 'from-green-600 to-emerald-600',
      features: [
        'Object recognition to music',
        'Color palette to chord progression',
        'Motion to rhythm conversion',
        'Scene composition to full song'
      ],
      tech: 'Computer vision + Generative audio AI'
    },
    {
      id: 'spatial-studio',
      title: 'Spatial Audio Studio',
      description: 'Mix songs by placing instruments in 3D space',
      icon: Wand2,
      gradient: 'from-orange-600 to-red-600',
      features: [
        'Drag stems in physical space',
        'Walk around the mix',
        'Gesture-based effects',
        'Room acoustics simulation'
      ],
      tech: 'Stem separation + Spatial audio rendering'
    },
    {
      id: 'geo-music',
      title: 'Geographic Soundscape',
      description: 'Music changes based on your location and surroundings',
      icon: Map,
      gradient: 'from-indigo-600 to-purple-600',
      features: [
        'Location-based playlists',
        'Weather-reactive music',
        'Local culture integration',
        'Historical audio tours'
      ],
      tech: 'GPS + Environment sensors + ML'
    },
  ];

  const vrFeatures = [
    {
      title: 'Virtual Venues',
      description: 'Visit recreated legendary concert halls',
      examples: ['Woodstock 1969', 'Live Aid 1985', 'Coachella 2024'],
      icon: Globe
    },
    {
      title: 'Music Creation Lab',
      description: 'Virtual instruments you can play with hand tracking',
      examples: ['Air guitar mode', '3D drum kit', 'Theremin space'],
      icon: Wand2
    },
    {
      title: 'Synesthesia Visualizer',
      description: 'See music as flowing colors and shapes',
      examples: ['Particle waves', 'Fractal gardens', 'Neural networks'],
      icon: Sparkles
    },
  ];

  return (
    <div className="h-full overflow-y-auto pb-32 bg-gradient-to-b from-[#0a0a1a] via-[#121212] to-[#1a1a0a]">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="relative">
            <Camera size={32} className="text-[#FF4E6B]" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0"
            >
              <div className="w-full h-full border-2 border-[#FF4E6B] border-dashed rounded-full" />
            </motion.div>
          </div>
          <h1 className="text-3xl font-bold text-white">AR/VR Music</h1>
        </div>
        <p className="text-[#B3B3B3] text-sm">Mixed reality audio experiences</p>
      </div>

      {/* Quick AR Launch */}
      <div className="px-6 mb-8">
        <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-left group hover:scale-[1.02] transition-transform">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
              <Camera size={32} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-white text-lg font-bold mb-1">Launch AR Camera</h3>
              <p className="text-white/80 text-sm">Point at the world and create music</p>
            </div>
            <Maximize className="text-white group-hover:rotate-45 transition-transform" size={24} />
          </div>
        </button>
      </div>

      {/* AR Experiences */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">AR Experiences</h2>
        <div className="space-y-4">
          {arExperiences.map((exp) => {
            const Icon = exp.icon;
            const isActive = arMode === exp.id;

            return (
              <motion.div
                key={exp.id}
                whileHover={{ scale: 1.01 }}
                className="relative overflow-hidden rounded-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${exp.gradient} opacity-10`} />
                <div className="relative bg-[#000000]/90 backdrop-blur-sm border border-white/10 rounded-xl p-5">
                  <div className="flex items-start gap-4 mb-3">
                    <div className={`w-14 h-14 bg-gradient-to-br ${exp.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon size={28} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-bold text-base mb-1">{exp.title}</h3>
                      <p className="text-[#B3B3B3] text-sm mb-2">{exp.description}</p>
                      <p className="text-[#FF4E6B] text-xs font-mono">{exp.tech}</p>
                    </div>
                    <button
                      onClick={() => setArMode(isActive ? null : exp.id)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-white text-black'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {isActive ? 'Stop' : 'Launch'}
                    </button>
                  </div>

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 pt-4 border-t border-white/10"
                    >
                      <p className="text-white text-xs font-semibold mb-2">Features:</p>
                      <div className="grid grid-cols-2 gap-2">
                        {exp.features.map((feature) => (
                          <div key={feature} className="flex items-start gap-2">
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${exp.gradient} mt-1.5 flex-shrink-0`} />
                            <p className="text-[#B3B3B3] text-xs">{feature}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* VR Features */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Virtual Reality</h2>
        <div className="space-y-3">
          {vrFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-start gap-3 mb-3">
                  <Icon size={20} className="text-[#FF4E6B] flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-sm mb-1">{feature.title}</h3>
                    <p className="text-[#B3B3B3] text-xs">{feature.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {feature.examples.map((example) => (
                    <span
                      key={example}
                      className="px-3 py-1 bg-white/5 rounded-full text-[#B3B3B3] text-[10px] border border-white/10"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live AR Preview */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">AR Preview</h2>
        <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-white/20">
          {/* Simulated AR view */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-center"
            >
              <Camera size={48} className="text-white/50 mx-auto mb-3" />
              <p className="text-white/70 text-sm">Enable camera to start AR</p>
            </motion.div>
          </div>

          {/* AR Overlay UI */}
          <div className="absolute top-4 left-4 right-4">
            <div className="flex items-center justify-between">
              <div className="bg-black/60 backdrop-blur-sm rounded-full px-3 py-2 border border-white/20">
                <p className="text-white text-xs font-mono">AR Active</p>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                  <Scan size={20} className="text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Scanning corners */}
          <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#FF4E6B]" />
          <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[#FF4E6B]" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[#FF4E6B]" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#FF4E6B]" />
        </div>
      </div>
    </div>
  );
}
