import { Home, Music2, Disc3, Library, Sparkles } from 'lucide-react';

interface BottomTabBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onPlayerExpand: () => void;
}

export function BottomTabBar({ activeTab, onTabChange, onPlayerExpand }: BottomTabBarProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'regional', icon: Music2, label: 'Regional' },
    { id: 'player', icon: Disc3, label: 'Now Playing', elevated: true },
    { id: 'library', icon: Library, label: 'Library' },
    { id: 'advanced', icon: Sparkles, label: 'Advanced' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#121212] border-t border-white/10 pb-safe">
      <div className="flex items-end justify-around px-4 h-20">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => tab.elevated ? onPlayerExpand() : onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
                tab.elevated ? 'transform -translate-y-2' : ''
              }`}
            >
              <div
                className={`flex items-center justify-center rounded-full transition-all duration-300 ${
                  tab.elevated
                    ? 'w-14 h-14 bg-gradient-to-br from-[#FF4E6B] to-[#1ed760] shadow-lg shadow-[#FF4E6B]/30'
                    : 'w-10 h-10'
                }`}
              >
                <Icon
                  size={tab.elevated ? 28 : 24}
                  className={`transition-colors ${
                    isActive ? 'text-white fill-current' : 'text-[#B3B3B3]'
                  }`}
                  strokeWidth={isActive && !tab.elevated ? 2.5 : 2}
                />
              </div>
              <span
                className={`text-[10px] font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-[#727272]'
                } ${tab.elevated ? 'hidden' : ''}`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
