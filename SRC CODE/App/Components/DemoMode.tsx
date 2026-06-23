import { Zap, Brain, Waves, TrendingUp, Award, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export function DemoMode() {
  const [demoStep, setDemoStep] = useState(0);
  const [biometrics, setBiometrics] = useState({
    heartRate: 72,
    brainwaveAlpha: 65,
    mood: 'Calm',
    energy: 45,
  });

  // Simulate biometric changes
  useEffect(() => {
    const interval = setInterval(() => {
      setBiometrics(prev => ({
        heartRate: Math.max(60, Math.min(100, prev.heartRate + (Math.random() - 0.5) * 4)),
        brainwaveAlpha: Math.max(40, Math.min(90, prev.brainwaveAlpha + (Math.random() - 0.5) * 10)),
        mood: ['Calm', 'Focused', 'Energized', 'Relaxed'][Math.floor(Math.random() * 4)],
        energy: Math.max(30, Math.min(80, prev.energy + (Math.random() - 0.5) * 8)),
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const demoScenarios = [
    {
      title: 'Neural Adaptation',
      description: 'Music BPM syncs with your heart rate',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      demo: (
        <div className="space-y-4">
          <div className="bg-black/40 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#B3B3B3] text-sm">Your Heart Rate</span>
              <span className="text-white font-bold">{biometrics.heartRate.toFixed(0)} BPM</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${(biometrics.heartRate - 60) / 40 * 100}%` }}
                className="h-full bg-gradient-to-r from-red-500 to-pink-500"
              />
            </div>
          </div>
          <div className="bg-black/40 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#B3B3B3] text-sm">Music Tempo (Auto-Adjusted)</span>
              <span className="text-[#FF4E6B] font-bold">{biometrics.heartRate.toFixed(0)} BPM</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${(biometrics.heartRate - 60) / 40 * 100}%` }}
                className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
              />
            </div>
          </div>
          <p className="text-[#B3B3B3] text-xs text-center italic">
            🎵 Music automatically adjusts to match your natural rhythm
          </p>
        </div>
      )
    },
    {
      title: 'Brainwave Synchronization',
      description: 'Optimize music for your mental state',
      icon: Waves,
      color: 'from-blue-500 to-cyan-500',
      demo: (
        <div className="space-y-4">
          <div className="grid grid-cols-5 gap-2">
            {['Delta', 'Theta', 'Alpha', 'Beta', 'Gamma'].map((wave, i) => (
              <div key={wave} className="text-center">
                <div className="h-20 bg-white/5 rounded relative overflow-hidden mb-2">
                  <motion.div
                    animate={{ height: i === 2 ? `${biometrics.brainwaveAlpha}%` : ['20%', '60%', '20%'] }}
                    transition={{ duration: 1 + i * 0.2, repeat: Infinity }}
                    className={`absolute bottom-0 w-full ${
                      i === 0 ? 'bg-purple-500' :
                      i === 1 ? 'bg-blue-500' :
                      i === 2 ? 'bg-green-500' :
                      i === 3 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                  />
                </div>
                <span className="text-[#B3B3B3] text-[10px]">{wave}</span>
              </div>
            ))}
          </div>
          <div className="bg-black/40 rounded-xl p-4">
            <p className="text-white font-semibold mb-1">Current State: {biometrics.mood}</p>
            <p className="text-[#B3B3B3] text-xs">
              Alpha waves at {biometrics.brainwaveAlpha.toFixed(0)}% - Ideal for creative work
            </p>
          </div>
          <p className="text-[#FF4E6B] text-xs text-center">
            ✨ Playing: "Deep Focus" playlist optimized for your brainwave pattern
          </p>
        </div>
      )
    },
    {
      title: 'Emotion AI Recognition',
      description: 'Camera detects your mood and adapts music',
      icon: Sparkles,
      color: 'from-orange-500 to-red-500',
      demo: (
        <div className="space-y-4">
          <div className="aspect-video bg-gradient-to-br from-orange-900/20 to-red-900/20 rounded-xl relative overflow-hidden border border-orange-500/20">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-32 h-32 border-4 border-orange-500 rounded-full mx-auto mb-4 relative"
                >
                  <div className="absolute inset-4 border-2 border-orange-400 rounded-full" />
                  <div className="absolute inset-8 border-2 border-orange-300 rounded-full" />
                </motion.div>
                <p className="text-white font-semibold">Face Detection Active</p>
              </div>
            </div>
            <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1">
              <p className="text-white text-xs">😊 Detected: Happy</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-black/40 rounded-xl p-3">
              <p className="text-[#B3B3B3] text-xs mb-1">Confidence</p>
              <p className="text-white font-bold">87%</p>
            </div>
            <div className="bg-black/40 rounded-xl p-3">
              <p className="text-[#B3B3B3] text-xs mb-1">Suggested Genre</p>
              <p className="text-[#FF4E6B] font-bold">Upbeat Pop</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Listen-to-Earn',
      description: 'Earn crypto tokens while enjoying music',
      icon: Award,
      color: 'from-yellow-500 to-orange-500',
      demo: (
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 rounded-xl p-6 border border-yellow-500/20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[#B3B3B3] text-sm">Today's Earnings</span>
              <motion.span
                key={Math.random()}
                initial={{ scale: 1.2, color: '#FF4E6B' }}
                animate={{ scale: 1, color: '#FFFFFF' }}
                className="text-2xl font-bold"
              >
                +{(45 + Math.random() * 10).toFixed(0)} TUNE
              </motion.span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-2">
              <motion.div
                animate={{ width: ['0%', '75%'] }}
                transition={{ duration: 3 }}
                className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
              />
            </div>
            <p className="text-[#B3B3B3] text-xs text-center">
              3h 24min listened today • 25 TUNE until next reward tier
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-black/40 rounded-lg p-3 text-center">
              <p className="text-yellow-400 text-lg font-bold">+12</p>
              <p className="text-[#727272] text-[9px]">Listening</p>
            </div>
            <div className="bg-black/40 rounded-lg p-3 text-center">
              <p className="text-purple-400 text-lg font-bold">+8</p>
              <p className="text-[#727272] text-[9px]">Curation</p>
            </div>
            <div className="bg-black/40 rounded-lg p-3 text-center">
              <p className="text-blue-400 text-lg font-bold">+5</p>
              <p className="text-[#727272] text-[9px]">Sharing</p>
            </div>
          </div>
          <p className="text-[#FF4E6B] text-xs text-center">
            💰 Total portfolio value: $1,250.50 (+12.5% this week)
          </p>
        </div>
      )
    },
    {
      title: 'AI Music Generation',
      description: 'Create original tracks from text prompts',
      icon: Zap,
      color: 'from-green-500 to-emerald-500',
      demo: (
        <div className="space-y-4">
          <div className="bg-black/40 rounded-xl p-4">
            <p className="text-[#B3B3B3] text-xs mb-2">Prompt:</p>
            <div className="bg-white/5 rounded-lg p-3 mb-3 border border-white/10">
              <p className="text-white text-sm italic">
                "Ambient guitar loop with soft piano, like a rainy afternoon"
              </p>
            </div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 4, repeat: Infinity }}
              className="h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mb-2"
            />
            <p className="text-[#FF4E6B] text-xs text-center">
              ✨ Generating your unique track...
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-black/40 rounded-lg p-3">
              <p className="text-[#B3B3B3] text-[10px] mb-1">Style</p>
              <p className="text-white text-xs font-semibold">Ambient</p>
            </div>
            <div className="bg-black/40 rounded-lg p-3">
              <p className="text-[#B3B3B3] text-[10px] mb-1">BPM</p>
              <p className="text-white text-xs font-semibold">72</p>
            </div>
            <div className="bg-black/40 rounded-lg p-3">
              <p className="text-[#B3B3B3] text-[10px] mb-1">Key</p>
              <p className="text-white text-xs font-semibold">A Minor</p>
            </div>
            <div className="bg-black/40 rounded-lg p-3">
              <p className="text-[#B3B3B3] text-[10px] mb-1">Duration</p>
              <p className="text-white text-xs font-semibold">3:24</p>
            </div>
          </div>
          <button className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg text-white font-semibold">
            Generate Track
          </button>
        </div>
      )
    },
    {
      title: 'Predictive Intelligence',
      description: 'AI predicts what you want to hear next',
      icon: TrendingUp,
      color: 'from-indigo-500 to-purple-500',
      demo: (
        <div className="space-y-4">
          <div className="bg-black/40 rounded-xl p-4">
            <p className="text-white font-semibold mb-3">AI Predictions (Next 30 min)</p>
            <div className="space-y-2">
              {[
                { time: '2:45 PM', mood: 'Need energy boost', confidence: 94 },
                { time: '3:00 PM', mood: 'Meeting stress', confidence: 87 },
                { time: '3:15 PM', mood: 'Celebration mode', confidence: 72 },
              ].map((prediction) => (
                <div key={prediction.time} className="flex items-center justify-between py-2 border-b border-white/5">
                  <div>
                    <p className="text-white text-sm font-medium">{prediction.time}</p>
                    <p className="text-[#B3B3B3] text-xs">{prediction.mood}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#FF4E6B] text-xs font-semibold">{prediction.confidence}%</p>
                    <p className="text-[#727272] text-[9px]">confidence</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 rounded-xl p-4 border border-indigo-500/20">
            <p className="text-white text-sm mb-2">🔮 Pre-loaded for you:</p>
            <p className="text-[#B3B3B3] text-xs">
              "Workout Energy" playlist will auto-start at 3:15 PM based on your calendar
            </p>
          </div>
        </div>
      )
    },
  ];

  const currentDemo = demoScenarios[demoStep];
  const Icon = currentDemo.icon;

  return (
    <div className="h-full overflow-y-auto pb-32 bg-gradient-to-b from-[#0a0a0a] via-[#121212] to-[#1a1a1a]">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Interactive Demo</h1>
        <p className="text-[#B3B3B3] text-sm">Experience next-gen features in action</p>
      </div>

      {/* Demo Navigation */}
      <div className="px-6 mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {demoScenarios.map((demo, index) => (
            <button
              key={demo.title}
              onClick={() => setDemoStep(index)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                demoStep === index
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-[#B3B3B3] hover:bg-white/10'
              }`}
            >
              {demo.title}
            </button>
          ))}
        </div>
      </div>

      {/* Current Demo */}
      <div className="px-6 mb-8">
        <motion.div
          key={demoStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`relative overflow-hidden rounded-2xl p-[2px] bg-gradient-to-r ${currentDemo.color}`}
        >
          <div className="bg-[#000000] rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-16 h-16 bg-gradient-to-br ${currentDemo.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                <Icon size={32} className="text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-white font-bold text-xl mb-1">{currentDemo.title}</h2>
                <p className="text-[#B3B3B3] text-sm">{currentDemo.description}</p>
              </div>
            </div>
            {currentDemo.demo}
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="px-6 mb-8">
        <div className="flex gap-3">
          <button
            onClick={() => setDemoStep((prev) => (prev > 0 ? prev - 1 : demoScenarios.length - 1))}
            className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-semibold transition-colors"
          >
            ← Previous
          </button>
          <button
            onClick={() => setDemoStep((prev) => (prev < demoScenarios.length - 1 ? prev + 1 : 0))}
            className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 rounded-lg text-white font-semibold transition-opacity"
          >
            Next →
          </button>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="px-6">
        <div className="flex justify-center gap-2">
          {demoScenarios.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all ${
                index === demoStep ? 'w-8 bg-white' : 'w-2 bg-white/20'
              }`}
            />
          ))}
        </div>
        <p className="text-center text-[#727272] text-xs mt-4">
          {demoStep + 1} of {demoScenarios.length} features
        </p>
      </div>
    </div>
  );
}
