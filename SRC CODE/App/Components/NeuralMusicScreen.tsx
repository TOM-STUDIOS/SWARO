import { Brain, Zap, Activity, Waves, Heart, Wind, Moon, Sun, Sparkles, Radio } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function NeuralMusicScreen() {
  const [activeMode, setActiveMode] = useState<string | null>(null);
  const [biometricData, setBiometricData] = useState({
    heartRate: 72,
    mood: 'Calm',
    energy: 45,
    focus: 78,
  });

  const neuralModes = [
    {
      id: 'brainwave',
      title: 'Brainwave Sync',
      subtitle: 'Music adapts to your neural patterns',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      feature: 'Real-time EEG integration',
      stats: ['Alpha waves: 65%', 'Focus mode: Active', 'Flow state: 12 min']
    },
    {
      id: 'biometric',
      title: 'Biometric Harmony',
      subtitle: 'Tempo matches your heartbeat',
      icon: Heart,
      color: 'from-red-500 to-orange-500',
      feature: 'Heart rate variability matching',
      stats: ['HR: 72 BPM', 'Music tempo: 72 BPM', 'Coherence: 94%']
    },
    {
      id: 'emotional',
      title: 'Emotion AI',
      subtitle: 'Facial recognition mood detection',
      icon: Sparkles,
      color: 'from-blue-500 to-cyan-500',
      feature: 'Computer vision emotion mapping',
      stats: ['Detected: Calm', 'Confidence: 87%', 'Transition: Gentle']
    },
    {
      id: 'circadian',
      title: 'Circadian Rhythm',
      subtitle: 'Music follows your body clock',
      icon: Moon,
      color: 'from-indigo-500 to-purple-500',
      feature: 'Chronobiology-based curation',
      stats: ['Sleep cycle: REM in 2h', 'Energy peak: 3:00 PM', 'Wind-down: 9:30 PM']
    },
  ];

  const advancedFeatures = [
    {
      id: 'quantum',
      title: 'Quantum Playlist',
      description: 'Superposition of all possible playlists until you listen',
      icon: Zap,
      color: 'text-yellow-400',
      status: 'Beta',
      detail: 'Uses quantum probability to generate perfectly unpredictable yet coherent mixes'
    },
    {
      id: 'neural-gen',
      title: 'Neural Audio Generation',
      description: 'AI creates unique tracks in real-time based on your preferences',
      icon: Brain,
      color: 'text-purple-400',
      status: 'Active',
      detail: 'GPT-4 Audio generates never-before-heard music tailored to you'
    },
    {
      id: 'spatial',
      title: '8D Spatial Theater',
      description: 'Full 360° immersive audio with head tracking',
      icon: Radio,
      color: 'text-blue-400',
      status: 'Active',
      detail: 'Dolby Atmos + Head tracking + Room acoustics simulation'
    },
    {
      id: 'predictive',
      title: 'Predictive Mood Engine',
      description: 'Predicts your music needs 30 minutes before you know',
      icon: Activity,
      color: 'text-green-400',
      status: 'Learning',
      detail: 'ML model trained on 10,000+ hours of your listening patterns'
    },
  ];

  return (
    <div className="h-full overflow-y-auto pb-32 bg-gradient-to-b from-[#0a0a0a] via-[#121212] to-[#1a1a1a]">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="relative">
            <Brain size={32} className="text-[#FF4E6B]" />
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-[#FF4E6B] rounded-full blur-md"
            />
          </div>
          <h1 className="text-3xl font-bold text-white">Neural Music</h1>
        </div>
        <p className="text-[#B3B3B3] text-sm">Next-generation adaptive audio intelligence</p>
      </div>

      {/* Real-time Biometric Dashboard */}
      <div className="px-6 mb-8">
        <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-2xl p-6 border border-purple-500/20">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Activity className="text-[#FF4E6B]" size={20} />
            Live Biometric Stream
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[#B3B3B3] text-xs mb-1">Heart Rate</p>
              <p className="text-white text-2xl font-bold">{biometricData.heartRate} BPM</p>
              <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <motion.div
                  animate={{ width: ['0%', '100%'] }}
                  transition={{ duration: 60/biometricData.heartRate, repeat: Infinity }}
                  className="h-full bg-red-500"
                />
              </div>
            </div>
            <div>
              <p className="text-[#B3B3B3] text-xs mb-1">Energy Level</p>
              <p className="text-white text-2xl font-bold">{biometricData.energy}%</p>
              <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-yellow-500" style={{ width: `${biometricData.energy}%` }} />
              </div>
            </div>
            <div>
              <p className="text-[#B3B3B3] text-xs mb-1">Mood State</p>
              <p className="text-white text-2xl font-bold">{biometricData.mood}</p>
            </div>
            <div>
              <p className="text-[#B3B3B3] text-xs mb-1">Focus Score</p>
              <p className="text-white text-2xl font-bold">{biometricData.focus}%</p>
              <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: `${biometricData.focus}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Neural Modes */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Neural Listening Modes</h2>
        <div className="space-y-3">
          {neuralModes.map((mode) => {
            const Icon = mode.icon;
            return (
              <motion.div
                key={mode.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setActiveMode(activeMode === mode.id ? null : mode.id)}
                className={`bg-gradient-to-r ${mode.color} p-[1px] rounded-xl cursor-pointer`}
              >
                <div className="bg-[#000000] rounded-xl p-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold mb-1">{mode.title}</h3>
                      <p className="text-[#B3B3B3] text-xs mb-2">{mode.subtitle}</p>
                      {activeMode === mode.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-3 pt-3 border-t border-white/10"
                        >
                          <p className="text-[#FF4E6B] text-sm font-medium mb-2">{mode.feature}</p>
                          {mode.stats.map((stat) => (
                            <p key={stat} className="text-[#B3B3B3] text-xs mb-1">• {stat}</p>
                          ))}
                        </motion.div>
                      )}
                    </div>
                    <button className={`px-4 py-2 rounded-full text-xs font-semibold ${
                      activeMode === mode.id
                        ? 'bg-white text-black'
                        : 'bg-white/10 text-white'
                    }`}>
                      {activeMode === mode.id ? 'Active' : 'Enable'}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Advanced AI Features */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Advanced Intelligence</h2>
        <div className="space-y-3">
          {advancedFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-start gap-4">
                  <Icon size={24} className={feature.color} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-white font-semibold text-sm">{feature.title}</h3>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                        feature.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                        feature.status === 'Beta' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {feature.status}
                      </span>
                    </div>
                    <p className="text-[#B3B3B3] text-xs mb-2">{feature.description}</p>
                    <p className="text-[#727272] text-[10px] italic">{feature.detail}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Neural Waveform Visualizer */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Live Neural Activity</h2>
        <div className="bg-black/40 rounded-xl p-6 border border-white/10">
          <div className="flex justify-around mb-4">
            {['Delta', 'Theta', 'Alpha', 'Beta', 'Gamma'].map((wave, i) => (
              <div key={wave} className="text-center">
                <p className="text-[#B3B3B3] text-[10px] mb-2">{wave}</p>
                <div className="w-12 h-24 bg-white/5 rounded relative overflow-hidden">
                  <motion.div
                    animate={{ height: ['20%', '80%', '20%'] }}
                    transition={{ duration: 1 + i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                    className={`absolute bottom-0 w-full ${
                      i === 0 ? 'bg-purple-500' :
                      i === 1 ? 'bg-blue-500' :
                      i === 2 ? 'bg-green-500' :
                      i === 3 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-[#B3B3B3] text-xs text-center">
            Music synchronized to your brainwave patterns in real-time
          </p>
        </div>
      </div>
    </div>
  );
}
