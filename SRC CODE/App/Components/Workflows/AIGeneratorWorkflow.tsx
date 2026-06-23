import { Wand2, Sparkles, Download, Share2, Play, Pause, RotateCcw, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface AIGeneratorWorkflowProps {
  onClose: () => void;
}

export function AIGeneratorWorkflow({ onClose }: AIGeneratorWorkflowProps) {
  const [step, setStep] = useState(1);
  const [prompt, setPrompt] = useState('');
  const [genre, setGenre] = useState('');
  const [mood, setMood] = useState('');
  const [duration, setDuration] = useState(180);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generatedTrack, setGeneratedTrack] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const genres = ['Electronic', 'Lo-fi', 'Jazz', 'Rock', 'Classical', 'Ambient', 'Hip-Hop', 'Pop'];
  const moods = ['Energetic', 'Calm', 'Melancholic', 'Happy', 'Dark', 'Dreamy', 'Aggressive', 'Peaceful'];

  const promptExamples = [
    'Ambient guitar with rain sounds',
    'Upbeat synthwave for driving',
    'Sad piano ballad in C minor',
    'Epic orchestral battle theme',
    'Chill lo-fi beats for studying',
    'Dark electronic cyberpunk',
  ];

  const handleGenerate = () => {
    setGenerating(true);
    setStep(3);

    // Simulate AI generation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setGenerating(false);
          setGeneratedTrack({
            title: 'AI Generated Track',
            duration: duration,
            bpm: Math.floor(Math.random() * 60) + 80,
            key: ['C', 'D', 'E', 'F', 'G', 'A', 'B'][Math.floor(Math.random() * 7)] + (Math.random() > 0.5 ? ' Major' : ' Minor'),
            energy: Math.floor(Math.random() * 40) + 60,
            instruments: ['Piano', 'Synth', 'Bass', 'Drums'].filter(() => Math.random() > 0.3),
          });
          setStep(4);
          return 100;
        }
        return prev + 2;
      });
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <button onClick={onClose} className="text-[#B3B3B3] hover:text-white">
            Cancel
          </button>
          <h2 className="text-white font-bold">AI Music Generator</h2>
          <div className="w-16" />
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b border-white/10">
          <div className="flex items-center justify-between max-w-md mx-auto">
            {['Describe', 'Customize', 'Generate', 'Review'].map((label, index) => (
              <div key={label} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  step > index + 1 ? 'bg-[#1DB954] text-black' :
                  step === index + 1 ? 'bg-white text-black' :
                  'bg-white/10 text-[#727272]'
                }`}>
                  {step > index + 1 ? '✓' : index + 1}
                </div>
                {index < 3 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    step > index + 1 ? 'bg-[#1DB954]' : 'bg-white/10'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between max-w-md mx-auto mt-2">
            {['Describe', 'Customize', 'Generate', 'Review'].map((label) => (
              <span key={label} className="text-[10px] text-[#B3B3B3] w-20 text-center">{label}</span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-2xl mx-auto"
              >
                <div className="text-center mb-8">
                  <Wand2 size={48} className="text-[#1DB954] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Describe Your Sound</h3>
                  <p className="text-[#B3B3B3]">Tell the AI what kind of music you want to create</p>
                </div>

                <div className="mb-6">
                  <label className="text-white text-sm font-medium mb-2 block">Your Prompt</label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Example: An energetic electronic track with heavy bass and dreamy synths..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-[#727272] focus:outline-none focus:border-[#1DB954] min-h-32"
                  />
                </div>

                <div className="mb-6">
                  <p className="text-[#B3B3B3] text-xs mb-3">Quick Examples:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {promptExamples.map((example) => (
                      <button
                        key={example}
                        onClick={() => setPrompt(example)}
                        className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-3 text-left text-white text-sm transition-colors"
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  disabled={!prompt}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                >
                  Continue to Customization
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-2xl mx-auto"
              >
                <div className="text-center mb-8">
                  <Settings size={48} className="text-[#1DB954] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Fine-Tune Settings</h3>
                  <p className="text-[#B3B3B3]">Customize the details of your track</p>
                </div>

                <div className="space-y-6 mb-8">
                  <div>
                    <label className="text-white text-sm font-medium mb-3 block">Genre</label>
                    <div className="grid grid-cols-4 gap-2">
                      {genres.map((g) => (
                        <button
                          key={g}
                          onClick={() => setGenre(g)}
                          className={`py-3 rounded-lg text-sm font-medium transition-all ${
                            genre === g
                              ? 'bg-[#1DB954] text-black'
                              : 'bg-white/5 text-white hover:bg-white/10'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium mb-3 block">Mood</label>
                    <div className="grid grid-cols-4 gap-2">
                      {moods.map((m) => (
                        <button
                          key={m}
                          onClick={() => setMood(m)}
                          className={`py-3 rounded-lg text-sm font-medium transition-all ${
                            mood === m
                              ? 'bg-[#1DB954] text-black'
                              : 'bg-white/5 text-white hover:bg-white/10'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium mb-3 block">
                      Duration: {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
                    </label>
                    <input
                      type="range"
                      min="30"
                      max="600"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-[#727272] mt-1">
                      <span>30s</span>
                      <span>10min</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleGenerate}
                    disabled={!genre || !mood}
                    className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                  >
                    Generate Track
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-2xl mx-auto text-center"
              >
                <div className="mb-8">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-24 h-24 mx-auto mb-6"
                  >
                    <Sparkles size={96} className="text-[#1DB954]" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">Generating Your Track</h3>
                  <p className="text-[#B3B3B3] mb-8">AI is composing based on your preferences...</p>

                  <div className="bg-white/5 rounded-xl p-6 mb-4">
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-2">
                      <motion.div
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                      />
                    </div>
                    <p className="text-white font-bold text-lg">{progress}%</p>
                  </div>

                  <div className="space-y-2 text-left">
                    {[
                      { label: 'Analyzing prompt', done: progress > 20 },
                      { label: 'Generating melody', done: progress > 40 },
                      { label: 'Creating harmony', done: progress > 60 },
                      { label: 'Adding instruments', done: progress > 80 },
                      { label: 'Mastering audio', done: progress > 95 },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3 text-sm">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          item.done ? 'bg-[#1DB954]' : 'bg-white/10'
                        }`}>
                          {item.done && <span className="text-black text-xs">✓</span>}
                        </div>
                        <span className={item.done ? 'text-white' : 'text-[#727272]'}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && generatedTrack && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto"
              >
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles size={40} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Track Generated!</h3>
                  <p className="text-[#B3B3B3]">Your unique AI-created music is ready</p>
                </div>

                {/* Track Preview */}
                <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-6 mb-6 border border-purple-500/20">
                  <div className="flex items-center gap-4 mb-6">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      {isPlaying ? (
                        <Pause size={28} className="text-white fill-white" />
                      ) : (
                        <Play size={28} className="text-white fill-white ml-1" />
                      )}
                    </button>
                    <div className="flex-1">
                      <h4 className="text-white font-bold text-lg mb-1">{prompt.slice(0, 50)}...</h4>
                      <p className="text-[#B3B3B3] text-sm">{genre} • {mood}</p>
                    </div>
                  </div>

                  {/* Waveform */}
                  <div className="flex gap-1 h-16 items-end mb-4">
                    {Array.from({ length: 50 }).map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: isPlaying ? ['20%', '100%', '20%'] : '30%' }}
                        transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0, delay: i * 0.02 }}
                        className="flex-1 bg-gradient-to-t from-purple-500 to-pink-500 rounded-full"
                      />
                    ))}
                  </div>

                  {/* Track Details */}
                  <div className="grid grid-cols-4 gap-3">
                    <div className="bg-black/30 rounded-lg p-3 text-center">
                      <p className="text-[#B3B3B3] text-xs mb-1">Duration</p>
                      <p className="text-white font-bold text-sm">
                        {Math.floor(generatedTrack.duration / 60)}:{(generatedTrack.duration % 60).toString().padStart(2, '0')}
                      </p>
                    </div>
                    <div className="bg-black/30 rounded-lg p-3 text-center">
                      <p className="text-[#B3B3B3] text-xs mb-1">BPM</p>
                      <p className="text-white font-bold text-sm">{generatedTrack.bpm}</p>
                    </div>
                    <div className="bg-black/30 rounded-lg p-3 text-center">
                      <p className="text-[#B3B3B3] text-xs mb-1">Key</p>
                      <p className="text-white font-bold text-sm">{generatedTrack.key}</p>
                    </div>
                    <div className="bg-black/30 rounded-lg p-3 text-center">
                      <p className="text-[#B3B3B3] text-xs mb-1">Energy</p>
                      <p className="text-white font-bold text-sm">{generatedTrack.energy}%</p>
                    </div>
                  </div>
                </div>

                {/* Instruments */}
                <div className="mb-6">
                  <p className="text-white text-sm font-medium mb-3">Instruments Used:</p>
                  <div className="flex flex-wrap gap-2">
                    {generatedTrack.instruments.map((inst: string) => (
                      <span key={inst} className="px-3 py-1 bg-white/10 rounded-full text-sm text-white">
                        {inst}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <button className="py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium flex items-center justify-center gap-2 transition-colors">
                    <Download size={20} />
                    <span className="text-sm">Download</span>
                  </button>
                  <button className="py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium flex items-center justify-center gap-2 transition-colors">
                    <Share2 size={20} />
                    <span className="text-sm">Share</span>
                  </button>
                  <button className="py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium flex items-center justify-center gap-2 transition-colors">
                    <RotateCcw size={20} />
                    <span className="text-sm">Remix</span>
                  </button>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setStep(1);
                      setPrompt('');
                      setGenre('');
                      setMood('');
                      setGeneratedTrack(null);
                      setProgress(0);
                    }}
                    className="flex-1 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold transition-colors"
                  >
                    Create Another
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold hover:opacity-90 transition-opacity"
                  >
                    Save to Library
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
