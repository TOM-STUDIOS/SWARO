import { Upload, Scissors, Download, Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface StemSeparatorWorkflowProps {
  onClose: () => void;
}

export function StemSeparatorWorkflow({ onClose }: StemSeparatorWorkflowProps) {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState<any>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stems, setStems] = useState<any[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleFileSelect = () => {
    // Simulate file selection
    setFile({
      name: 'Blinding Lights - The Weeknd.mp3',
      size: '8.4 MB',
      duration: 200,
    });
    setStep(2);
  };

  const handleProcess = () => {
    setProcessing(true);
    setStep(3);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setProcessing(false);
          setStems([
            { id: 1, name: 'Vocals', color: 'from-pink-500 to-rose-500', volume: 100, muted: false, waveform: Array.from({ length: 50 }, () => Math.random()) },
            { id: 2, name: 'Drums', color: 'from-red-500 to-orange-500', volume: 100, muted: false, waveform: Array.from({ length: 50 }, () => Math.random()) },
            { id: 3, name: 'Bass', color: 'from-purple-500 to-indigo-500', volume: 100, muted: false, waveform: Array.from({ length: 50 }, () => Math.random()) },
            { id: 4, name: 'Guitar', color: 'from-blue-500 to-cyan-500', volume: 100, muted: false, waveform: Array.from({ length: 50 }, () => Math.random()) },
            { id: 5, name: 'Synth', color: 'from-green-500 to-emerald-500', volume: 100, muted: false, waveform: Array.from({ length: 50 }, () => Math.random()) },
            { id: 6, name: 'Other', color: 'from-yellow-500 to-amber-500', volume: 100, muted: false, waveform: Array.from({ length: 50 }, () => Math.random()) },
          ]);
          setStep(4);
          return 100;
        }
        return prev + 1.5;
      });
    }, 100);
  };

  const toggleMute = (id: number) => {
    setStems(prev => prev.map(s => s.id === id ? { ...s, muted: !s.muted } : s));
  };

  const updateVolume = (id: number, volume: number) => {
    setStems(prev => prev.map(s => s.id === id ? { ...s, volume } : s));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <button onClick={onClose} className="text-[#B3B3B3] hover:text-white">
            Close
          </button>
          <h2 className="text-white font-bold">Stem Separator</h2>
          <div className="w-16" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-2xl mx-auto text-center"
              >
                <Scissors size={64} className="text-[#1DB954] mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-white mb-3">Separate Any Track</h3>
                <p className="text-[#B3B3B3] mb-8 text-lg">
                  AI-powered stem separation extracts vocals, drums, bass, and instruments
                </p>

                <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-2xl p-8 border border-blue-500/20 mb-8">
                  <button
                    onClick={handleFileSelect}
                    className="w-full py-16 border-2 border-dashed border-white/20 rounded-xl hover:border-[#1DB954] transition-colors group"
                  >
                    <Upload size={48} className="text-[#B3B3B3] group-hover:text-[#1DB954] mx-auto mb-4 transition-colors" />
                    <p className="text-white font-semibold mb-2">Click to upload track</p>
                    <p className="text-[#727272] text-sm">MP3, WAV, FLAC • Max 50MB</p>
                  </button>
                </div>

                <div className="text-left space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#1DB954] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-black text-xs font-bold">1</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">Upload your track</p>
                      <p className="text-[#727272] text-sm">Any audio file works</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#1DB954] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-black text-xs font-bold">2</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">AI processes the audio</p>
                      <p className="text-[#727272] text-sm">Takes 30-60 seconds</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#1DB954] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-black text-xs font-bold">3</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">Mix, download, remix</p>
                      <p className="text-[#727272] text-sm">Full control over each stem</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && file && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-2xl mx-auto"
              >
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Confirm Track</h3>

                <div className="bg-white/5 rounded-xl p-6 mb-8 border border-white/10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                      <Volume2 size={32} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold">{file.name}</h4>
                      <p className="text-[#B3B3B3] text-sm">{file.size} • {Math.floor(file.duration / 60)}:{(file.duration % 60).toString().padStart(2, '0')}</p>
                    </div>
                  </div>

                  <div className="bg-black/30 rounded-lg p-4">
                    <p className="text-[#B3B3B3] text-xs mb-2">What will be extracted:</p>
                    <div className="grid grid-cols-3 gap-2">
                      {['Vocals', 'Drums', 'Bass', 'Guitar', 'Synth', 'Other'].map((stem) => (
                        <div key={stem} className="bg-white/5 rounded px-2 py-1 text-center">
                          <span className="text-white text-xs">{stem}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl p-4 mb-8 border border-blue-500/10">
                  <p className="text-white text-sm mb-2">⚡ AI Processing Details:</p>
                  <ul className="text-[#B3B3B3] text-xs space-y-1">
                    <li>• Neural network: Demucs 4.0 (Studio grade)</li>
                    <li>• Estimated time: ~45 seconds</li>
                    <li>• Output quality: 44.1kHz / 16-bit</li>
                    <li>• 6 individual stem tracks</li>
                  </ul>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold transition-colors"
                  >
                    Change File
                  </button>
                  <button
                    onClick={handleProcess}
                    className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-bold hover:opacity-90 transition-opacity"
                  >
                    Start Separation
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
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="w-24 h-24 mx-auto mb-6"
                >
                  <Scissors size={96} className="text-[#1DB954]" />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-2">Processing Audio</h3>
                <p className="text-[#B3B3B3] mb-8">AI is separating stems from your track...</p>

                <div className="bg-white/5 rounded-xl p-6 mb-6">
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden mb-3">
                    <motion.div
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                    />
                  </div>
                  <p className="text-white font-bold text-xl">{progress.toFixed(0)}%</p>
                </div>

                <div className="space-y-2 text-left">
                  {[
                    { label: 'Analyzing audio structure', done: progress > 15 },
                    { label: 'Extracting vocals', done: progress > 30 },
                    { label: 'Isolating drums', done: progress > 45 },
                    { label: 'Separating bass', done: progress > 60 },
                    { label: 'Extracting instruments', done: progress > 80 },
                    { label: 'Finalizing stems', done: progress > 95 },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        item.done ? 'bg-[#1DB954]' : 'bg-white/10'
                      }`}>
                        {item.done && <span className="text-black text-xs">✓</span>}
                      </div>
                      <span className={`text-sm ${item.done ? 'text-white' : 'text-[#727272]'}`}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && stems.length > 0 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
              >
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Stems Separated!</h3>
                  <p className="text-[#B3B3B3]">Mix and control each element independently</p>
                </div>

                {/* Master Controls */}
                <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-4 mb-6 border border-blue-500/20">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-white font-bold">{file?.name}</h4>
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      {isPlaying ? (
                        <Pause size={20} className="text-white fill-white" />
                      ) : (
                        <Play size={20} className="text-white fill-white ml-0.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Individual Stems */}
                <div className="space-y-4 mb-6">
                  {stems.map((stem) => (
                    <div key={stem.id} className={`bg-gradient-to-r ${stem.color} p-[1px] rounded-xl`}>
                      <div className="bg-[#121212] rounded-xl p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <button
                            onClick={() => toggleMute(stem.id)}
                            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                              stem.muted ? 'bg-white/10' : 'bg-white/20'
                            }`}
                          >
                            {stem.muted ? (
                              <VolumeX size={20} className="text-[#727272]" />
                            ) : (
                              <Volume2 size={20} className="text-white" />
                            )}
                          </button>
                          <div className="flex-1">
                            <p className="text-white font-semibold mb-1">{stem.name}</p>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={stem.volume}
                              onChange={(e) => updateVolume(stem.id, Number(e.target.value))}
                              className="w-full"
                              disabled={stem.muted}
                            />
                          </div>
                          <span className="text-white text-sm font-bold w-12 text-right">
                            {stem.muted ? '0%' : `${stem.volume}%`}
                          </span>
                          <button className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-white text-xs transition-colors">
                            <Download size={16} />
                          </button>
                        </div>
                        {/* Mini waveform */}
                        <div className="flex gap-0.5 h-8 items-end">
                          {stem.waveform.map((height: number, i: number) => (
                            <div
                              key={i}
                              className={`flex-1 bg-gradient-to-t ${stem.color} rounded-full opacity-${stem.muted ? '30' : '100'}`}
                              style={{ height: `${height * 100}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-3 gap-3">
                  <button className="py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium transition-colors">
                    Export All
                  </button>
                  <button className="py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium transition-colors">
                    Create Remix
                  </button>
                  <button
                    onClick={onClose}
                    className="py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-bold hover:opacity-90 transition-opacity"
                  >
                    Save Project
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
