import { Home, Music2, Disc3, Library, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ModernBottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onPlayerExpand: () => void;
}

export function ModernBottomNav({ activeTab, onTabChange, onPlayerExpand }: ModernBottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home', gradient: 'from-purple-500 to-pink-500' },
    { id: 'regional', icon: Music2, label: 'Regional', gradient: 'from-blue-500 to-cyan-500' },
    { id: 'player', icon: Disc3, label: 'Playing', elevated: true, gradient: 'from-pink-500 to-orange-500' },
    { id: 'library', icon: Library, label: 'Library', gradient: 'from-green-500 to-emerald-500' },
    { id: 'advanced', icon: Sparkles, label: 'Advanced', gradient: 'from-yellow-500 to-orange-500' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 pb-safe">
      {/* Glass Background */}
      <div className="backdrop-blur-2xl bg-black/40 border-t border-white/10">
        <div className="flex items-end justify-around px-4 py-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            if (tab.elevated) {
              return (
                <motion.button
                  key={tab.id}
                  onClick={onPlayerExpand}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="relative -mt-8"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${tab.gradient} rounded-full flex items-center justify-center shadow-2xl`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full" />
                    <Icon size={28} className="text-white relative z-10" />
                  </div>
                </motion.button>
              );
            }

            return (
              <motion.button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex flex-col items-center gap-1 px-4 py-2 relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className={`absolute inset-0 bg-gradient-to-br ${tab.gradient} opacity-20 rounded-2xl`}
                    transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                  />
                )}
                <Icon
                  size={24}
                  className={`relative z-10 transition-colors ${
                    isActive ? 'text-white' : 'text-white/50'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span
                  className={`text-[10px] font-medium relative z-10 transition-colors ${
                    isActive ? 'text-white' : 'text-white/50'
                  }`}
                >
                  {tab.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
