import { motion } from 'motion/react';
import { ChevronLeft, Bell, Music, Crown, Radio } from 'lucide-react';

interface NotificationsScreenProps {
  onBack: () => void;
}

export function NotificationsScreen({ onBack }: NotificationsScreenProps) {
  const notifications = [
    {
      id: 1,
      type: 'new_release',
      icon: Music,
      title: 'New Release',
      message: 'Your favorite artist just dropped a new album!',
      time: '2 hours ago',
      unread: true,
    },
    {
      id: 2,
      type: 'premium',
      icon: Crown,
      title: 'Premium Offer',
      message: 'Get 2 months free with yearly subscription',
      time: '1 day ago',
      unread: true,
    },
    {
      id: 3,
      type: 'playlist',
      icon: Radio,
      title: 'Playlist Update',
      message: 'Discover Weekly has been updated with new tracks',
      time: '3 days ago',
      unread: true,
    },
  ];

  return (
    <div className="h-full overflow-y-auto pb-28 bg-gradient-to-b from-[#000000] via-[#111111] to-[#000000]">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center">
            <ChevronLeft size={24} className="text-white" />
          </button>
          <h1 className="text-white font-semibold text-lg">Notifications</h1>
          <button className="text-[#FF4E6B] text-sm font-medium">Mark all read</button>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((notif, index) => {
            const Icon = notif.icon;
            return (
              <motion.div
                key={notif.id}
                className={`rounded-2xl p-4 ${notif.unread ? 'bg-white/10' : 'bg-white/5'}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#FF4E6B]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-[#FF4E6B]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-white font-semibold">{notif.title}</h3>
                      {notif.unread && <div className="w-2 h-2 bg-[#FF4E6B] rounded-full" />}
                    </div>
                    <p className="text-white/70 text-sm mb-2">{notif.message}</p>
                    <p className="text-white/40 text-xs">{notif.time}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
