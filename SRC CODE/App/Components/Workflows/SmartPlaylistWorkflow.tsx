import { Sparkles, Plus, Minus, Play, Save, Wand2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface SmartPlaylistWorkflowProps {
  onClose: () => void;
}

export function SmartPlaylistWorkflow({ onClose }: SmartPlaylistWorkflowProps) {
  const [step, setStep] = useState(1);
  const [playlistName, setPlaylistName] = useState('');
  const [rules, setRules] = useState<any[]>([]);
  const [generating, setGenerating] = useState(false);
  const [generatedTracks, setGeneratedTracks] = useState<any[]>([]);

  const ruleTypes = [
    { id: 'genre', label: 'Genre', options: ['Pop', 'Rock', 'Jazz', 'Electronic', 'Hip-Hop', 'Classical'] },
    { id: 'mood', label: 'Mood', options: ['Happy', 'Sad', 'Energetic', 'Calm', 'Angry', 'Romantic'] },
    { id: 'year', label: 'Year', options: ['2020s', '2010s', '2000s', '1990s', '1980s', '1970s'] },
    { id: 'bpm', label: 'BPM', options: ['Slow (60-90)', 'Medium (90-120)', 'Fast (120-150)', 'Very Fast (150+)'] },
    { id: 'energy', label: 'Energy', options: ['Low', 'Medium', 'High', 'Very High'] },
    { id: 'artist', label: 'Artist', options: ['Similar to...', 'Exact match', 'Exclude'] },
  ];

  const addRule = () => {
    setRules([...rules, { type: '', operator: 'is', value: '' }]);
  };

  const removeRule = (index: number) => {
    setRules(rules.filter((_, i) => i !== index));
  };

  const updateRule = (index: number, field: string, value: string) => {
    setRules(rules.map((rule, i) => i === index ? { ...rule, [field]: value } : rule));
  };

  const handleGenerate = () => {
    setGenerating(true);
    setStep(3);

    setTimeout(() => {
      setGeneratedTracks([
        { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', genre: 'Pop', year: '2020', bpm: 171, energy: 'High' },
        { id: 2, title: 'Levitating', artist: 'Dua Lipa', genre: 'Pop', year: '2020', bpm: 103, energy: 'High' },
        { id: 3, title: 'Good 4 U', artist: 'Olivia Rodrigo', genre: 'Pop', year: '2021', bpm: 166, energy: 'High' },
        { id: 4, title: 'Save Your Tears', artist: 'The Weeknd', genre: 'Pop', year: '2020', bpm: 118, energy: 'High' },
        { id: 5, title: 'Peaches', artist: 'Justin Bieber', genre: 'Pop', year: '2021', bpm: 90, energy: 'Medium' },
        { id: 6, title: 'Kiss Me More', artist: 'Doja Cat', genre: 'Pop', year: '2021', bpm: 111, energy: 'High' },
        { id: 7, title: 'Stay', artist: 'The Kid LAROI', genre: 'Pop', year: '2021', bpm: 169, energy: 'High' },
        { id: 8, title: 'Heat Waves', artist: 'Glass Animals', genre: 'Pop', year: '2020', bpm: 130, energy: 'Medium' },
      ]);
      setGenerating(false);
      setStep(4);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <button onClick={onClose} className="text-[#B3B3B3] hover:text-white">
            Cancel
          </button>
          <h2 className="text-white font-bold">Smart Playlist</h2>
          <div className="w-16" />
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b border-white/10">
          <div className="flex items-center justify-between max-w-md mx-auto">
            {['Name', 'Rules', 'Generate', 'Review'].map((label, index) => (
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
                  <Sparkles size={64} className="text-[#1DB954] mx-auto mb-4" />
                  <h3 className="text-3xl font-bold text-white mb-2">Create Smart Playlist</h3>
                  <p className="text-[#B3B3B3] text-lg">
                    Set rules and watch your playlist update automatically
                  </p>
                </div>

                <div className="mb-8">
                  <label className="text-white text-sm font-medium mb-2 block">Playlist Name</label>
                  <input
                    type="text"
                    value={playlistName}
                    onChange={(e) => setPlaylistName(e.target.value)}
                    placeholder="My Smart Playlist"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#727272] focus:outline-none focus:border-[#1DB954]"
                  />
                </div>

                <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-xl p-6 mb-8 border border-purple-500/20">
                  <h4 className="text-white font-semibold mb-3">What are Smart Playlists?</h4>
                  <ul className="space-y-2 text-[#B3B3B3] text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1DB954]">•</span>
                      <span>Auto-update based on your rules</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1DB954]">•</span>
                      <span>Combine multiple criteria (genre, mood, BPM, etc.)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1DB954]">•</span>
                      <span>Always fresh - new songs added automatically</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1DB954]">•</span>
                      <span>Perfect for discovering new music</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => setStep(2)}
                  disabled={!playlistName}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                >
                  Continue to Rules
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
                  <Wand2 size={48} className="text-[#1DB954] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Set Your Rules</h3>
                  <p className="text-[#B3B3B3]">Define what tracks should be included</p>
                </div>

                <div className="space-y-4 mb-6">
                  {rules.map((rule, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/5 rounded-xl p-4 border border-white/10"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1 grid grid-cols-3 gap-3">
                          <select
                            value={rule.type}
                            onChange={(e) => updateRule(index, 'type', e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#1DB954]"
                          >
                            <option value="">Select type...</option>
                            {ruleTypes.map((type) => (
                              <option key={type.id} value={type.id}>{type.label}</option>
                            ))}
                          </select>
                          <select
                            value={rule.operator}
                            onChange={(e) => updateRule(index, 'operator', e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#1DB954]"
                          >
                            <option value="is">is</option>
                            <option value="is-not">is not</option>
                            <option value="contains">contains</option>
                          </select>
                          <select
                            value={rule.value}
                            onChange={(e) => updateRule(index, 'value', e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#1DB954]"
                          >
                            <option value="">Select value...</option>
                            {rule.type && ruleTypes.find(t => t.id === rule.type)?.options.map((opt) => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        </div>
                        <button
                          onClick={() => removeRule(index)}
                          className="w-8 h-8 bg-red-500/20 hover:bg-red-500/30 rounded-lg flex items-center justify-center transition-colors"
                        >
                          <Minus size={16} className="text-red-400" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <button
                  onClick={addRule}
                  className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium mb-8 flex items-center justify-center gap-2 transition-colors"
                >
                  <Plus size={20} />
                  Add Rule
                </button>

                {rules.length > 0 && (
                  <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl p-4 mb-6 border border-blue-500/10">
                    <p className="text-white text-sm mb-2">📊 Estimated matches:</p>
                    <p className="text-[#1DB954] text-2xl font-bold">~{Math.floor(Math.random() * 200 + 50)} songs</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleGenerate}
                    disabled={rules.length === 0}
                    className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                  >
                    Generate Playlist
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles size={96} className="text-[#1DB954] mx-auto mb-6" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Finding Your Music</h3>
                <p className="text-[#B3B3B3] mb-8">Scanning library for matching tracks...</p>

                <div className="space-y-3">
                  {[
                    'Analyzing your library',
                    'Applying rules',
                    'Sorting by relevance',
                    'Finalizing playlist',
                  ].map((task, i) => (
                    <motion.div
                      key={task}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.5 }}
                      className="flex items-center gap-3"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.5 + 0.3 }}
                        className="w-5 h-5 bg-[#1DB954] rounded-full flex items-center justify-center"
                      >
                        <span className="text-black text-xs">✓</span>
                      </motion.div>
                      <span className="text-white text-sm">{task}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && generatedTracks.length > 0 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
              >
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Playlist Created!</h3>
                  <p className="text-[#B3B3B3]">{generatedTracks.length} tracks match your rules</p>
                </div>

                {/* Playlist Header */}
                <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-6 mb-6 border border-purple-500/20">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                      <Sparkles size={40} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold text-xl mb-1">{playlistName}</h4>
                      <p className="text-[#B3B3B3] text-sm mb-2">Smart Playlist • Auto-updating</p>
                      <div className="flex items-center gap-2">
                        {rules.map((rule, i) => (
                          <span key={i} className="px-2 py-1 bg-white/10 rounded text-xs text-white">
                            {rule.value}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button className="w-14 h-14 bg-[#1DB954] rounded-full flex items-center justify-center hover:scale-105 transition-transform">
                      <Play size={24} className="text-white fill-white ml-1" />
                    </button>
                  </div>
                </div>

                {/* Track List */}
                <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden mb-6">
                  <div className="max-h-96 overflow-y-auto">
                    {generatedTracks.map((track, index) => (
                      <div
                        key={track.id}
                        className="flex items-center gap-4 p-3 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                      >
                        <span className="text-[#727272] text-sm w-8">{index + 1}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-medium text-sm truncate">{track.title}</p>
                          <p className="text-[#B3B3B3] text-xs">{track.artist}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[#727272] text-xs">{track.genre}</p>
                          <p className="text-[#727272] text-xs">{track.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Auto-Update Info */}
                <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl p-4 mb-6 border border-blue-500/10">
                  <p className="text-white text-sm mb-2">🔄 Auto-Update Enabled</p>
                  <p className="text-[#B3B3B3] text-xs">
                    This playlist will automatically add new songs that match your rules.
                    Last updated: just now
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setStep(1);
                      setRules([]);
                      setPlaylistName('');
                      setGeneratedTracks([]);
                    }}
                    className="flex-1 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-bold transition-colors"
                  >
                    Create Another
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Save size={20} />
                    Save Playlist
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
