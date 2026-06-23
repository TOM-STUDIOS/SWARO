import { Camera, Scan, Sparkles, Play, Download, Share2, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface ARScannerWorkflowProps {
  onClose: () => void;
}

export function ARScannerWorkflow({ onClose }: ARScannerWorkflowProps) {
  const [step, setStep] = useState(1);
  const [scanning, setScanning] = useState(false);
  const [scannedObject, setScannedObject] = useState<any>(null);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generatedMusic, setGeneratedMusic] = useState<any>(null);

  const handleStartScan = () => {
    setScanning(true);
    setStep(2);

    // Simulate scanning
    setTimeout(() => {
      setScannedObject({
        object: 'Sunset',
        colors: ['#FF6B35', '#F7931E', '#FDC830', '#E63946'],
        mood: 'Warm & Peaceful',
        elements: ['Orange sky', 'Silhouettes', 'Horizon'],
      });
      setScanning(false);
      setStep(3);
    }, 3000);
  };

  const handleGenerateMusic = () => {
    setGenerating(true);
    setStep(4);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setGenerating(false);
          setGeneratedMusic({
            title: 'Sunset Melody',
            description: 'AI-generated from your scanned scene',
            genre: 'Ambient',
            mood: 'Peaceful',
            duration: 180,
            bpm: 72,
            key: 'A Major',
            instruments: ['Piano', 'Strings', 'Ambient Pads'],
          });
          setStep(5);
          return 100;
        }
        return prev + 2;
      });
    }, 80);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 py-4">
          <button
            onClick={onClose}
            className="w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20"
          >
            <span className="text-white">✕</span>
          </button>
          <h2 className="text-white font-bold">AR Music Scanner</h2>
          <div className="w-10" />
        </div>

        <div className="flex-1">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex items-center justify-center px-6"
              >
                <div className="text-center max-w-md">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-32 h-32 mx-auto mb-6 relative"
                  >
                    <Camera size={128} className="text-[#1DB954]" />
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 border-4 border-[#1DB954] border-dashed rounded-full"
                    />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-3">Scan Your World</h3>
                  <p className="text-[#B3B3B3] mb-8 text-lg">
                    Point your camera at anything to generate music inspired by what you see
                  </p>

                  <div className="bg-white/5 rounded-xl p-6 mb-8 border border-white/10 text-left">
                    <p className="text-white font-semibold mb-3">What can you scan?</p>
                    <ul className="space-y-2 text-[#B3B3B3] text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-[#1DB954]">•</span>
                        <span>Nature scenes (sunset, ocean, forest)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#1DB954]">•</span>
                        <span>Objects (artwork, furniture, plants)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#1DB954]">•</span>
                        <span>Colors and patterns</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#1DB954]">•</span>
                        <span>Emotions and moods</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={handleStartScan}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Camera size={24} />
                    Enable Camera
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full relative"
              >
                {/* Camera View */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-900/30 to-purple-900/30" />

                {/* Scanning Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-64 h-64 border-4 border-[#1DB954] rounded-lg"
                  />
                  <motion.div
                    animate={{ y: ['-100%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-64 h-1 bg-[#1DB954] shadow-lg shadow-[#1DB954]/50"
                  />
                </div>

                {/* Corner Markers */}
                {[
                  { top: '20%', left: '10%' },
                  { top: '20%', right: '10%' },
                  { bottom: '20%', left: '10%' },
                  { bottom: '20%', right: '10%' },
                ].map((pos, i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    className="absolute w-8 h-8 border-2 border-[#1DB954]"
                    style={{
                      ...pos,
                      borderTopWidth: pos.top ? 2 : 0,
                      borderBottomWidth: pos.bottom ? 2 : 0,
                      borderLeftWidth: pos.left ? 2 : 0,
                      borderRightWidth: pos.right ? 2 : 0,
                    }}
                  />
                ))}

                {/* Status */}
                <div className="absolute bottom-32 left-0 right-0 text-center">
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Scan size={48} className="text-[#1DB954] mx-auto mb-3" />
                    <p className="text-white font-bold text-xl">Analyzing scene...</p>
                    <p className="text-[#B3B3B3] text-sm mt-1">Detecting colors, shapes, and mood</p>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {step === 3 && scannedObject && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="h-full flex items-center justify-center px-6"
              >
                <div className="max-w-2xl w-full">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Sparkles size={40} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Scene Analyzed!</h3>
                    <p className="text-[#B3B3B3]">Ready to generate music from what we found</p>
                  </div>

                  {/* Detected Object */}
                  <div className="bg-gradient-to-br from-orange-900/30 to-purple-900/30 rounded-2xl p-6 mb-6 border border-orange-500/20">
                    <div className="mb-4">
                      <p className="text-[#B3B3B3] text-xs mb-2">DETECTED</p>
                      <h4 className="text-white font-bold text-2xl">{scannedObject.object}</h4>
                    </div>

                    {/* Color Palette */}
                    <div className="mb-4">
                      <p className="text-[#B3B3B3] text-xs mb-2">COLOR PALETTE</p>
                      <div className="flex gap-2">
                        {scannedObject.colors.map((color: string) => (
                          <div
                            key={color}
                            className="flex-1 h-16 rounded-lg border-2 border-white/20"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Elements */}
                    <div className="mb-4">
                      <p className="text-[#B3B3B3] text-xs mb-2">ELEMENTS</p>
                      <div className="flex flex-wrap gap-2">
                        {scannedObject.elements.map((element: string) => (
                          <span
                            key={element}
                            className="px-3 py-1 bg-white/10 rounded-full text-white text-sm border border-white/20"
                          >
                            {element}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Mood */}
                    <div>
                      <p className="text-[#B3B3B3] text-xs mb-2">DETECTED MOOD</p>
                      <p className="text-[#1DB954] font-bold text-lg">{scannedObject.mood}</p>
                    </div>
                  </div>

                  {/* AI Interpretation */}
                  <div className="bg-white/5 rounded-xl p-4 mb-6 border border-white/10">
                    <p className="text-white text-sm mb-2">🎵 AI Interpretation:</p>
                    <p className="text-[#B3B3B3] text-sm">
                      Warm orange tones suggest peaceful, ambient music. We'll create a calming
                      melody with soft piano and strings, matching the serene sunset atmosphere.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setStep(2);
                        setScannedObject(null);
                        handleStartScan();
                      }}
                      className="flex-1 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold transition-colors flex items-center justify-center gap-2"
                    >
                      <RotateCcw size={20} />
                      Rescan
                    </button>
                    <button
                      onClick={handleGenerateMusic}
                      className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    >
                      <Sparkles size={20} />
                      Generate Music
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex items-center justify-center px-6"
              >
                <div className="max-w-md text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  >
                    <Sparkles size={96} className="text-[#1DB954] mx-auto mb-6" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">Creating Your Song</h3>
                  <p className="text-[#B3B3B3] mb-8">Transforming visual data into music...</p>

                  <div className="bg-white/5 rounded-xl p-6 mb-4">
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-2">
                      <motion.div
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                      />
                    </div>
                    <p className="text-white font-bold text-lg">{progress}%</p>
                  </div>

                  <div className="space-y-2 text-left">
                    {[
                      { label: 'Converting colors to chords', done: progress > 20 },
                      { label: 'Mapping mood to tempo', done: progress > 40 },
                      { label: 'Creating melody', done: progress > 60 },
                      { label: 'Adding harmony', done: progress > 80 },
                      { label: 'Finalizing composition', done: progress > 95 },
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

            {step === 5 && generatedMusic && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full overflow-y-auto px-6 py-8"
              >
                <div className="max-w-2xl mx-auto">
                  <div className="text-center mb-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Sparkles size={48} className="text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">Music Created!</h3>
                    <p className="text-[#B3B3B3]">Your scene has been transformed into sound</p>
                  </div>

                  {/* Generated Track */}
                  <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-2xl p-6 mb-6 border border-blue-500/20">
                    <div className="flex items-center gap-4 mb-6">
                      <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform flex-shrink-0">
                        <Play size={36} className="text-white fill-white ml-1" />
                      </button>
                      <div className="flex-1">
                        <h4 className="text-white font-bold text-xl mb-1">{generatedMusic.title}</h4>
                        <p className="text-[#B3B3B3] text-sm">{generatedMusic.description}</p>
                      </div>
                    </div>

                    {/* Waveform */}
                    <div className="flex gap-1 h-20 items-end mb-6">
                      {Array.from({ length: 60 }).map((_, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full"
                          style={{ height: `${Math.random() * 100}%` }}
                        />
                      ))}
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-4 gap-3 mb-4">
                      <div className="bg-black/30 rounded-lg p-3 text-center">
                        <p className="text-[#B3B3B3] text-xs mb-1">Genre</p>
                        <p className="text-white font-bold text-sm">{generatedMusic.genre}</p>
                      </div>
                      <div className="bg-black/30 rounded-lg p-3 text-center">
                        <p className="text-[#B3B3B3] text-xs mb-1">BPM</p>
                        <p className="text-white font-bold text-sm">{generatedMusic.bpm}</p>
                      </div>
                      <div className="bg-black/30 rounded-lg p-3 text-center">
                        <p className="text-[#B3B3B3] text-xs mb-1">Key</p>
                        <p className="text-white font-bold text-sm">{generatedMusic.key}</p>
                      </div>
                      <div className="bg-black/30 rounded-lg p-3 text-center">
                        <p className="text-[#B3B3B3] text-xs mb-1">Duration</p>
                        <p className="text-white font-bold text-sm">3:00</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-[#B3B3B3] text-xs mb-2">Instruments:</p>
                      <div className="flex flex-wrap gap-2">
                        {generatedMusic.instruments.map((inst: string) => (
                          <span key={inst} className="px-3 py-1 bg-white/10 rounded-full text-white text-sm">
                            {inst}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    <button className="py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium flex items-center justify-center gap-2 transition-colors">
                      <Download size={20} />
                      Download
                    </button>
                    <button className="py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium flex items-center justify-center gap-2 transition-colors">
                      <Share2 size={20} />
                      Share
                    </button>
                    <button
                      onClick={() => {
                        setStep(1);
                        setScannedObject(null);
                        setGeneratedMusic(null);
                        setProgress(0);
                      }}
                      className="py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium flex items-center justify-center gap-2 transition-colors"
                    >
                      <RotateCcw size={20} />
                      New Scan
                    </button>
                  </div>

                  <button
                    onClick={onClose}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-bold hover:opacity-90 transition-opacity"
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
