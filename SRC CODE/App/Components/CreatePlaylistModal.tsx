import { X, Music, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface CreatePlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatePlaylist: (name: string, description: string) => void;
}

export function CreatePlaylistModal({ isOpen, onClose, onCreatePlaylist }: CreatePlaylistModalProps) {
  const [playlistName, setPlaylistName] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = () => {
    if (playlistName.trim()) {
      onCreatePlaylist(playlistName, description);
      setPlaylistName('');
      setDescription('');
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-x-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 top-1/2 -translate-y-1/2 w-auto sm:w-[480px] max-w-[calc(100vw-2rem)] bg-gradient-to-br from-[#111111] to-[#000000] rounded-3xl border border-white/10 shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10">
              <h2 className="text-white text-lg sm:text-xl font-bold">Create Playlist</h2>
              <motion.button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
                whileTap={{ scale: 0.9 }}
              >
                <X size={20} className="text-white" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 space-y-5">
              {/* Cover Image Placeholder */}
              <div className="flex justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-white/5 border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-white/10 transition-colors"
                >
                  <ImageIcon size={32} className="text-white/40" />
                  <span className="text-white/40 text-xs">Add cover</span>
                </motion.div>
              </div>

              {/* Playlist Name */}
              <div className="space-y-2">
                <label className="text-white/60 text-sm font-medium">Playlist Name</label>
                <input
                  type="text"
                  value={playlistName}
                  onChange={(e) => setPlaylistName(e.target.value)}
                  placeholder="My Awesome Playlist"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#FF4E6B] transition-colors text-sm sm:text-base"
                  autoFocus
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-white/60 text-sm font-medium">Description (Optional)</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add a description..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#FF4E6B] transition-colors resize-none text-sm sm:text-base"
                  rows={3}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                <motion.button
                  onClick={onClose}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 text-white hover:bg-white/10 transition-colors font-medium text-sm sm:text-base"
                  whileTap={{ scale: 0.98 }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  onClick={handleCreate}
                  disabled={!playlistName.trim()}
                  className="flex-1 px-4 py-3 rounded-xl bg-[#FF4E6B] text-black font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity text-sm sm:text-base"
                  whileTap={{ scale: playlistName.trim() ? 0.98 : 1 }}
                >
                  Create Playlist
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
