import { Users, UserPlus, Music, MessageCircle, Heart, Send, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface ListeningPartyWorkflowProps {
  onClose: () => void;
}

export function ListeningPartyWorkflow({ onClose }: ListeningPartyWorkflowProps) {
  const [step, setStep] = useState(1);
  const [partyName, setPartyName] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [maxGuests, setMaxGuests] = useState(50);
  const [partyCode, setPartyCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [reactions, setReactions] = useState<any[]>([]);

  const [guests] = useState([
    { id: 1, name: 'Sarah M.', avatar: '👩', status: 'listening', joined: '2m ago' },
    { id: 2, name: 'Mike K.', avatar: '👨', status: 'listening', joined: '5m ago' },
    { id: 3, name: 'Emma L.', avatar: '👱‍♀️', status: 'away', joined: '8m ago' },
    { id: 4, name: 'Josh T.', avatar: '🧔', status: 'listening', joined: '12m ago' },
  ]);

  const [queue] = useState([
    { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', addedBy: 'You', duration: 200, votes: 5 },
    { id: 2, title: 'Levitating', artist: 'Dua Lipa', addedBy: 'Sarah M.', duration: 203, votes: 3 },
    { id: 3, title: 'Good 4 U', artist: 'Olivia Rodrigo', addedBy: 'Mike K.', duration: 178, votes: 2 },
  ]);

  const handleCreateParty = () => {
    setPartyCode(`PARTY-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
    setMessages([
      { id: 1, user: 'System', text: 'Party started! Share the code with friends.', time: 'now', isSystem: true },
    ]);
    setStep(2);
  };

  const handleCopyCode = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    setMessages(prev => [...prev, {
      id: prev.length + 1,
      user: 'You',
      text: message,
      time: 'now',
      isSystem: false
    }]);
    setMessage('');
  };

  const handleReaction = (emoji: string) => {
    setReactions(prev => [...prev, {
      id: Math.random(),
      emoji,
      x: Math.random() * 80 + 10,
      y: 100
    }]);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <button onClick={onClose} className="text-[#B3B3B3] hover:text-white">
            Close
          </button>
          <h2 className="text-white font-bold">Listening Party</h2>
          <div className="w-16" />
        </div>

        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-2xl mx-auto px-6 py-8"
              >
                <div className="text-center mb-8">
                  <Users size={64} className="text-[#1DB954] mx-auto mb-4" />
                  <h3 className="text-3xl font-bold text-white mb-2">Create Listening Party</h3>
                  <p className="text-[#B3B3B3]">Listen to music together in perfect sync</p>
                </div>

                <div className="space-y-6 mb-8">
                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">Party Name</label>
                    <input
                      type="text"
                      value={partyName}
                      onChange={(e) => setPartyName(e.target.value)}
                      placeholder="Friday Night Vibes"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#727272] focus:outline-none focus:border-[#1DB954]"
                    />
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium mb-3 block">Privacy</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setIsPrivate(false)}
                        className={`py-4 rounded-xl border-2 transition-all ${
                          !isPrivate
                            ? 'border-[#1DB954] bg-[#1DB954]/10'
                            : 'border-white/10 bg-white/5'
                        }`}
                      >
                        <p className="text-white font-semibold mb-1">Public</p>
                        <p className="text-[#727272] text-xs">Anyone can join</p>
                      </button>
                      <button
                        onClick={() => setIsPrivate(true)}
                        className={`py-4 rounded-xl border-2 transition-all ${
                          isPrivate
                            ? 'border-[#1DB954] bg-[#1DB954]/10'
                            : 'border-white/10 bg-white/5'
                        }`}
                      >
                        <p className="text-white font-semibold mb-1">Private</p>
                        <p className="text-[#727272] text-xs">Invite only</p>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium mb-3 block">
                      Max Guests: {maxGuests}
                    </label>
                    <input
                      type="range"
                      min="5"
                      max="100"
                      value={maxGuests}
                      onChange={(e) => setMaxGuests(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-[#727272] mt-1">
                      <span>5</span>
                      <span>100</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCreateParty}
                  disabled={!partyName}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                >
                  Start Party
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col"
              >
                {/* Party Header */}
                <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border-b border-purple-500/20 px-6 py-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="text-white font-bold text-lg">{partyName}</h3>
                      <p className="text-[#B3B3B3] text-sm">{guests.length} listening</p>
                    </div>
                    <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm font-medium flex items-center gap-2 transition-colors">
                      <UserPlus size={16} />
                      Invite
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-black/30 rounded-lg px-3 py-2">
                      <p className="text-white font-mono text-sm">{partyCode}</p>
                    </div>
                    <button
                      onClick={handleCopyCode}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      {copied ? (
                        <Check size={20} className="text-[#1DB954]" />
                      ) : (
                        <Copy size={20} className="text-white" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Now Playing */}
                <div className="bg-black/40 border-b border-white/10 px-6 py-4">
                  <p className="text-[#B3B3B3] text-xs mb-2">NOW PLAYING</p>
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg" />
                    <div className="flex-1">
                      <h4 className="text-white font-bold">{queue[0].title}</h4>
                      <p className="text-[#B3B3B3] text-sm">{queue[0].artist}</p>
                    </div>
                  </div>
                  <div className="mt-3 h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      animate={{ width: ['0%', '100%'] }}
                      transition={{ duration: 10, repeat: Infinity }}
                      className="h-full bg-[#1DB954]"
                    />
                  </div>
                  {/* Reaction Overlay */}
                  <div className="relative h-0">
                    <AnimatePresence>
                      {reactions.map((reaction) => (
                        <motion.div
                          key={reaction.id}
                          initial={{ y: 0, opacity: 1, scale: 1 }}
                          animate={{ y: -100, opacity: 0, scale: 1.5 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 2 }}
                          className="absolute text-2xl"
                          style={{ left: `${reaction.x}%` }}
                        >
                          {reaction.emoji}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Quick Reactions */}
                <div className="border-b border-white/10 px-6 py-3">
                  <div className="flex gap-2">
                    {['❤️', '🔥', '💯', '🎵', '👏', '😍'].map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => handleReaction(emoji)}
                        className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center text-xl transition-colors"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 flex overflow-hidden">
                  {/* Chat */}
                  <div className="flex-1 flex flex-col border-r border-white/10">
                    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                      {messages.map((msg) => (
                        <div key={msg.id} className={msg.isSystem ? 'text-center' : ''}>
                          {msg.isSystem ? (
                            <p className="text-[#727272] text-xs">{msg.text}</p>
                          ) : (
                            <div className="bg-white/5 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-white font-semibold text-sm">{msg.user}</span>
                                <span className="text-[#727272] text-xs">{msg.time}</span>
                              </div>
                              <p className="text-white text-sm">{msg.text}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="p-4 border-t border-white/10">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          placeholder="Say something..."
                          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-[#727272] focus:outline-none focus:border-[#1DB954] text-sm"
                        />
                        <button
                          onClick={handleSendMessage}
                          className="w-10 h-10 bg-[#1DB954] rounded-lg flex items-center justify-center hover:opacity-90 transition-opacity"
                        >
                          <Send size={18} className="text-black" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="w-80 flex flex-col">
                    {/* Guests */}
                    <div className="p-4 border-b border-white/10">
                      <h4 className="text-white font-semibold mb-3 text-sm">Guests ({guests.length})</h4>
                      <div className="space-y-2">
                        {guests.map((guest) => (
                          <div key={guest.id} className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-lg">
                              {guest.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-white text-sm font-medium truncate">{guest.name}</p>
                              <p className="text-[#727272] text-xs">{guest.joined}</p>
                            </div>
                            <div className={`w-2 h-2 rounded-full ${
                              guest.status === 'listening' ? 'bg-[#1DB954]' : 'bg-[#727272]'
                            }`} />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Queue */}
                    <div className="flex-1 overflow-y-auto p-4">
                      <h4 className="text-white font-semibold mb-3 text-sm">Queue ({queue.length - 1} next)</h4>
                      <div className="space-y-2">
                        {queue.slice(1).map((track, index) => (
                          <div key={track.id} className="bg-white/5 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[#727272] text-xs">#{index + 2}</span>
                              <p className="text-white text-sm font-medium flex-1 truncate">{track.title}</p>
                            </div>
                            <p className="text-[#727272] text-xs mb-2">{track.artist}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-[#727272] text-xs">by {track.addedBy}</span>
                              <div className="flex items-center gap-1">
                                <Heart size={12} className="text-[#1DB954]" />
                                <span className="text-[#1DB954] text-xs">{track.votes}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
