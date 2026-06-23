import { motion } from 'motion/react';
import { X, Users, Sparkles, Share2, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface BlendPlaylistModalProps {
  onClose: () => void;
  onCreateBlend: (friendName: string) => void;
  userName: string;
}

export function BlendPlaylistModal({ onClose, onCreateBlend, userName }: BlendPlaylistModalProps) {
  const [step, setStep] = useState<'intro' | 'invite' | 'created'>('intro');
  const [friendName, setFriendName] = useState('');
  const [inviteLink, setInviteLink] = useState('swaro.app/blend/k3h9s2');
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://${inviteLink}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCreateBlend = () => {
    if (friendName.trim()) {
      setStep('created');
      setTimeout(() => {
        onCreateBlend(friendName);
        onClose();
      }, 2000);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-gradient-to-b from-[#000000] to-[#111111] rounded-3xl p-6 md:p-8 max-w-md w-full border border-white/10"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#FF4E6B] to-[#FF4E6B] rounded-full flex items-center justify-center">
              <Users size={24} className="text-black" />
            </div>
            <h2 className="text-white text-2xl font-bold">Blend</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={24} className="text-white" />
          </button>
        </div>

        {/* Intro Step */}
        {step === 'intro' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Blend Visualization */}
            <div className="relative h-48 flex items-center justify-center mb-6">
              <motion.div
                className="absolute left-8 w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border-4 border-white/20"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-full h-full flex items-center justify-center text-white text-4xl font-bold">
                  {userName.charAt(0)}
                </div>
              </motion.div>
              <motion.div
                className="absolute right-8 w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-green-500 border-4 border-white/20"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, -5, 0],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                <div className="w-full h-full flex items-center justify-center text-white text-4xl font-bold">
                  ?
                </div>
              </motion.div>
              <motion.div
                className="absolute w-16 h-16 rounded-full bg-[#FF4E6B] flex items-center justify-center"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Sparkles size={32} className="text-black" />
              </motion.div>
            </div>

            <div className="text-center space-y-3">
              <h3 className="text-white text-xl font-bold">Make a Blend</h3>
              <p className="text-white/70 text-sm">
                Invite a friend and get a playlist that combines your music tastes. Updates daily with songs you both love.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-white/5 rounded-2xl p-4">
                <div className="w-8 h-8 bg-[#FF4E6B]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#FF4E6B] font-bold">1</span>
                </div>
                <p className="text-white/80 text-sm">Invite a friend to join your Blend</p>
              </div>
              <div className="flex items-start gap-3 bg-white/5 rounded-2xl p-4">
                <div className="w-8 h-8 bg-[#FF4E6B]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#FF4E6B] font-bold">2</span>
                </div>
                <p className="text-white/80 text-sm">We'll combine your favorite songs</p>
              </div>
              <div className="flex items-start gap-3 bg-white/5 rounded-2xl p-4">
                <div className="w-8 h-8 bg-[#FF4E6B]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#FF4E6B] font-bold">3</span>
                </div>
                <p className="text-white/80 text-sm">Enjoy a shared playlist that updates daily</p>
              </div>
            </div>

            <button
              onClick={() => setStep('invite')}
              className="w-full bg-[#FF4E6B] text-black py-4 rounded-full font-bold text-lg hover:bg-[#e63d5a] transition-colors"
            >
              Create Blend
            </button>
          </motion.div>
        )}

        {/* Invite Step */}
        {step === 'invite' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center">
              <p className="text-white/70 text-sm">Invite a friend to your Blend</p>
            </div>

            <div>
              <label className="text-white/70 text-sm mb-2 block">Friend's Name</label>
              <input
                type="text"
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
                placeholder="Enter their name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#FF4E6B]"
                autoFocus
              />
            </div>

            <div>
              <label className="text-white/70 text-sm mb-2 block">Share Invite Link</label>
              <div className="flex gap-2">
                <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/60 text-sm truncate">
                  {inviteLink}
                </div>
                <button
                  onClick={handleCopyLink}
                  className="bg-white/10 hover:bg-white/20 rounded-xl px-4 py-3 transition-colors"
                >
                  {copied ? (
                    <Check size={20} className="text-[#FF4E6B]" />
                  ) : (
                    <Copy size={20} className="text-white" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep('intro')}
                className="flex-1 bg-white/10 text-white py-3 rounded-full font-semibold hover:bg-white/20 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleCreateBlend}
                disabled={!friendName.trim()}
                className="flex-1 bg-[#FF4E6B] text-black py-3 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#e63d5a] transition-colors"
              >
                Create Blend
              </button>
            </div>

            <button className="w-full flex items-center justify-center gap-2 text-white/60 text-sm py-3 hover:text-white transition-colors">
              <Share2 size={16} />
              Share via other apps
            </button>
          </motion.div>
        )}

        {/* Created Step */}
        {step === 'created' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6 text-center"
          >
            <motion.div
              className="w-32 h-32 mx-auto relative"
              animate={{
                rotate: 360,
              }}
              transition={{ duration: 2, ease: 'linear', repeat: Infinity }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-50 blur-xl" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF4E6B] to-[#FF4E6B] rounded-full flex items-center justify-center">
                <Sparkles size={48} className="text-black" />
              </div>
            </motion.div>

            <div>
              <h3 className="text-white text-2xl font-bold mb-2">Blend Created!</h3>
              <p className="text-white/70 text-sm">
                Your Blend with {friendName} is ready.<br />
                Check your Library to start listening!
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-4">
              <p className="text-white/60 text-xs">
                Your Blend will update daily with fresh songs based on both your tastes
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
