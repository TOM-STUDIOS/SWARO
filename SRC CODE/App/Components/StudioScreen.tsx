import { Mic, Music, Wand2, Scissors, Sliders, Radio, Download, Share2, Play, Pause, Camera, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { AIGeneratorWorkflow } from './workflows/AIGeneratorWorkflow';
import { StemSeparatorWorkflow } from './workflows/StemSeparatorWorkflow';
import { ListeningPartyWorkflow } from './workflows/ListeningPartyWorkflow';
import { ARScannerWorkflow } from './workflows/ARScannerWorkflow';

export function StudioScreen() {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeWorkflow, setActiveWorkflow] = useState<string | null>(null);

  const studioTools = [
    {
      id: 'ai-composer',
      title: 'AI Composer',
      description: 'Generate complete tracks from text prompts',
      icon: Wand2,
      gradient: 'from-purple-600 to-pink-600',
      features: [
        'Text-to-music generation',
        'Style transfer (make any song sound like...)',
        'Melody continuation',
        'Harmony suggestions'
      ],
      examples: ['Ambient guitar loop', 'Upbeat synthwave', 'Jazz piano solo'],
      workflowId: 'ai-generator'
    },
    {
      id: 'stem-separator',
      title: 'Stem Separator',
      description: 'Isolate vocals, drums, bass, and instruments',
      icon: Scissors,
      gradient: 'from-blue-600 to-cyan-600',
      features: [
        'Neural source separation',
        '6-stem isolation',
        'Real-time processing',
        'Export individual tracks'
      ],
      quality: 'Studio-grade AI (Demucs 4.0)',
      workflowId: 'stem-separator'
    },
    {
      id: 'ar-scanner',
      title: 'AR Music Scanner',
      description: 'Point camera at objects to generate music',
      icon: Camera,
      gradient: 'from-orange-600 to-red-600',
      features: [
        'Object-to-music conversion',
        'Color palette analysis',
        'Mood detection',
        'Real-time generation'
      ],
      processing: 'Computer vision + Generative AI',
      workflowId: 'ar-scanner'
    },
    {
      id: 'listening-party',
      title: 'Listening Party',
      description: 'Listen together in perfect sync',
      icon: Users,
      gradient: 'from-pink-600 to-rose-600',
      features: [
        'Real-time synchronization',
        'Live chat & reactions',
        'Collaborative queue',
        'Up to 100 guests'
      ],
      processing: 'WebRTC + WebSocket sync',
      workflowId: 'listening-party'
    },
    {
      id: 'voice-clone',
      title: 'Voice Synthesizer',
      description: 'Clone and transform voices with AI',
      icon: Mic,
      gradient: 'from-green-600 to-emerald-600',
      features: [
        'Voice cloning (1 min sample)',
        'Singer conversion',
        'Accent transformation',
        'Auto-tune and pitch correction'
      ],
      warning: 'Ethical use only - watermarked'
    },
    {
      id: 'mastering',
      title: 'AI Mastering Suite',
      description: 'Professional mastering in seconds',
      icon: Sliders,
      gradient: 'from-orange-600 to-red-600',
      features: [
        'Genre-specific mastering',
        'Loudness normalization',
        'Stereo widening',
        'Reference track matching'
      ],
      processing: 'Grammy-winner trained models'
    },
  ];

  const remixTools = [
    {
      title: 'Beat Sync',
      description: 'Automatically match tempo and align tracks',
      icon: Radio
    },
    {
      title: 'Key Detection',
      description: 'Find harmonic matches for perfect mashups',
      icon: Music
    },
    {
      title: 'Loop Generator',
      description: 'Extract and create seamless loops',
      icon: Play
    },
  ];

  const [projects] = useState([
    {
      id: 1,
      title: 'Summer Remix',
      duration: '3:24',
      stems: 5,
      modified: '2 hours ago',
      waveform: true
    },
    {
      id: 2,
      title: 'AI Generated Beat',
      duration: '2:48',
      stems: 8,
      modified: '1 day ago',
      waveform: true
    },
  ]);

  return (
    <>
      {/* Workflows */}
      {activeWorkflow === 'ai-generator' && (
        <AIGeneratorWorkflow onClose={() => setActiveWorkflow(null)} />
      )}
      {activeWorkflow === 'stem-separator' && (
        <StemSeparatorWorkflow onClose={() => setActiveWorkflow(null)} />
      )}
      {activeWorkflow === 'listening-party' && (
        <ListeningPartyWorkflow onClose={() => setActiveWorkflow(null)} />
      )}
      {activeWorkflow === 'ar-scanner' && (
        <ARScannerWorkflow onClose={() => setActiveWorkflow(null)} />
      )}

    <div className="h-full overflow-y-auto pb-32 bg-gradient-to-b from-[#0a0a0a] via-[#121212] to-[#1a1a1a]">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="relative">
            <Music size={32} className="text-[#FF4E6B]" />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 bg-[#FF4E6B] rounded-full blur-md opacity-50"
            />
          </div>
          <h1 className="text-3xl font-bold text-white">Music Studio</h1>
        </div>
        <p className="text-[#B3B3B3] text-sm">Create, remix, and master your music</p>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mb-8">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setIsRecording(!isRecording)}
            className={`p-4 rounded-xl border transition-all ${
              isRecording
                ? 'bg-red-500 border-red-500'
                : 'bg-white/5 border-white/10 hover:bg-white/10'
            }`}
          >
            <Mic size={24} className="text-white mb-2" />
            <p className="text-white text-sm font-semibold">
              {isRecording ? 'Recording...' : 'Record'}
            </p>
          </button>
          <button
            onClick={() => setActiveWorkflow('ai-generator')}
            className="p-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 transition-transform"
          >
            <Wand2 size={24} className="text-white mb-2" />
            <p className="text-white text-sm font-semibold">AI Generate</p>
          </button>
        </div>
      </div>

      {/* Recording Visualizer */}
      {isRecording && (
        <div className="px-6 mb-8">
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-black/40 rounded-xl p-6 border border-red-500/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white font-semibold">Recording in progress</p>
                <p className="text-[#B3B3B3] text-xs">00:23</p>
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-4 h-4 bg-red-500 rounded-full"
              />
            </div>
            <div className="flex gap-1 h-20 items-end justify-center">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: ['20%', '100%', '20%'] }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.05,
                    ease: 'easeInOut'
                  }}
                  className="w-1 bg-gradient-to-t from-red-500 to-orange-500 rounded-full"
                />
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Studio Tools */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">AI Studio Tools</h2>
        <div className="space-y-4">
          {studioTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.id}
                whileHover={{ scale: 1.01 }}
                className="relative overflow-hidden rounded-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${tool.gradient} opacity-10`} />
                <div className="relative bg-[#000000]/90 backdrop-blur-sm border border-white/10 rounded-xl p-5">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${tool.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon size={28} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-bold text-base mb-1">{tool.title}</h3>
                      <p className="text-[#B3B3B3] text-sm mb-3">{tool.description}</p>

                      {tool.features && (
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          {tool.features.map((feature) => (
                            <div key={feature} className="flex items-start gap-1.5">
                              <div className={`w-1 h-1 rounded-full bg-gradient-to-br ${tool.gradient} mt-1.5 flex-shrink-0`} />
                              <p className="text-[#B3B3B3] text-xs">{feature}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {tool.quality && (
                        <p className="text-[#FF4E6B] text-xs font-mono mb-2">{tool.quality}</p>
                      )}
                      {tool.processing && (
                        <p className="text-[#FF4E6B] text-xs font-mono mb-2">{tool.processing}</p>
                      )}
                      {tool.warning && (
                        <p className="text-yellow-400 text-xs mb-2">⚠️ {tool.warning}</p>
                      )}

                      {tool.examples && (
                        <div className="flex flex-wrap gap-2">
                          {tool.examples.map((example) => (
                            <span
                              key={example}
                              className="px-3 py-1 bg-white/5 rounded-full text-[#B3B3B3] text-[10px] border border-white/10 hover:bg-white/10 cursor-pointer transition-colors"
                            >
                              {example}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => tool.workflowId && setActiveWorkflow(tool.workflowId)}
                    className="mt-4 w-full py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm font-semibold transition-colors"
                  >
                    Launch {tool.title}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Remix Tools */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Remix & DJ Tools</h2>
        <div className="space-y-3">
          {remixTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div key={tool.title} className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-3">
                  <Icon size={20} className="text-[#FF4E6B]" />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-sm">{tool.title}</h3>
                    <p className="text-[#B3B3B3] text-xs">{tool.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Projects */}
      <div className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Recent Projects</h2>
          <button className="text-[#FF4E6B] text-sm font-semibold">View All →</button>
        </div>
        <div className="space-y-3">
          {projects.map((project) => (
            <div key={project.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-4 mb-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 bg-[#FF4E6B] rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                >
                  {isPlaying ? (
                    <Pause size={20} className="text-white fill-white" />
                  ) : (
                    <Play size={20} className="text-white fill-white ml-0.5" />
                  )}
                </button>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-sm">{project.title}</h3>
                  <p className="text-[#B3B3B3] text-xs">{project.duration} • {project.stems} stems</p>
                </div>
                <div className="flex gap-2">
                  <button className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Share2 size={16} className="text-white" />
                  </button>
                  <button className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Download size={16} className="text-white" />
                  </button>
                </div>
              </div>
              {/* Waveform */}
              <div className="flex gap-0.5 h-12 items-end">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-[#FF4E6B] rounded-t"
                    style={{ height: `${Math.random() * 100}%` }}
                  />
                ))}
              </div>
              <p className="text-[#727272] text-[10px] mt-2">Modified {project.modified}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
