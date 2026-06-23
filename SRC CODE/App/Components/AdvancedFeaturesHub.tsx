import { Brain, Camera, Coins, Music, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NeuralMusicScreen } from './NeuralMusicScreen';
import { ARMusicScreen } from './ARMusicScreen';
import { BlockchainMusicScreen } from './BlockchainMusicScreen';
import { StudioScreen } from './StudioScreen';
import { DemoMode } from './DemoMode';

interface AdvancedFeaturesHubProps {
  activeFeature: string | null;
  onFeatureChange: (feature: string | null) => void;
}

export function AdvancedFeaturesHub({ activeFeature, onFeatureChange }: AdvancedFeaturesHubProps) {
  const features = [
    {
      id: 'demo',
      title: 'Interactive Demo',
      subtitle: 'See features in action',
      icon: Sparkles,
      gradient: 'from-pink-600 to-rose-600',
      component: DemoMode
    },
    {
      id: 'neural',
      title: 'Neural Music',
      subtitle: 'Biometric & AI-powered listening',
      icon: Brain,
      gradient: 'from-purple-600 to-pink-600',
      component: NeuralMusicScreen
    },
    {
      id: 'ar',
      title: 'AR/VR Music',
      subtitle: 'Mixed reality experiences',
      icon: Camera,
      gradient: 'from-blue-600 to-cyan-600',
      component: ARMusicScreen
    },
    {
      id: 'blockchain',
      title: 'Web3 Music',
      subtitle: 'NFTs & tokenized ownership',
      icon: Coins,
      gradient: 'from-yellow-600 to-orange-600',
      component: BlockchainMusicScreen
    },
    {
      id: 'studio',
      title: 'AI Studio',
      subtitle: 'Create & remix with AI',
      icon: Music,
      gradient: 'from-green-600 to-emerald-600',
      component: StudioScreen
    },
  ];

  const selectedFeature = features.find(f => f.id === activeFeature);
  const FeatureComponent = selectedFeature?.component;

  if (activeFeature && FeatureComponent) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="fixed inset-0 z-50 bg-[#000000]"
        >
          <div className="sticky top-0 z-10 bg-[#000000] border-b border-white/10">
            <div className="flex items-center justify-between px-6 py-4">
              <button
                onClick={() => onFeatureChange(null)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} className="text-white" />
              </button>
              <h2 className="text-lg font-bold text-white">{selectedFeature.title}</h2>
              <div className="w-10" />
            </div>
          </div>
          <FeatureComponent />
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div className="h-full overflow-y-auto pb-32 bg-[#000000]">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Advanced Features</h1>
        <p className="text-white/40 text-sm">Next-generation music technology</p>
      </div>

      {/* Features Grid */}
      <div className="px-6 space-y-4">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <motion.button
              key={feature.id}
              onClick={() => onFeatureChange(feature.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full relative overflow-hidden rounded-2xl p-[1px] bg-gradient-to-r ${feature.gradient}`}
            >
              <div className="bg-[#000000] rounded-2xl p-6 mx-[0px] my-[2px]">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-white font-bold text-lg mb-1">{feature.title}</h3>
                    <p className="text-white/40 text-sm">{feature.subtitle}</p>
                  </div>
                  <div className={`text-2xl opacity-50 bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent`}>
                    →
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Coming Soon Teasers */}
      <div className="px-6 mt-8">
        <h2 className="text-xl font-bold text-white mb-4">Coming Soon</h2>
        <div className="space-y-3">
          {[
            { title: 'Haptic Music', desc: 'Feel the bass through haptic feedback', icon: '📳' },
            { title: 'Dream Playlist', desc: 'AI generates music from your dreams', icon: '💭' },
            { title: 'Social Concerts', desc: 'Attend virtual concerts with friends', icon: '🎪' },
            { title: 'Taste-to-Sound', desc: 'Convert flavors to musical experiences', icon: '👅' },
          ].map((item) => (
            <div key={item.title} className="bg-white/5 rounded-xl p-4 border border-white/10 opacity-50">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                  <p className="text-white/40 text-xs">{item.desc}</p>
                </div>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
