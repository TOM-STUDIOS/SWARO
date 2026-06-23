import { Coins, TrendingUp, Award, Users, Lock, Unlock, Zap, Gift } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function BlockchainMusicScreen() {
  const [wallet, setWallet] = useState({
    balance: 1250.50,
    nfts: 12,
    tokens: 5000,
    royalties: 324.75
  });

  const nftCollections = [
    {
      id: 1,
      title: 'Exclusive Album Drop',
      artist: 'The Weeknd',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
      edition: '1 of 100',
      price: 2.5,
      perks: ['Early access', 'Virtual meet', 'Physical vinyl'],
      rarity: 'Legendary'
    },
    {
      id: 2,
      title: 'Unreleased Demo Session',
      artist: 'Dua Lipa',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      edition: '45 of 500',
      price: 0.8,
      perks: ['Behind the scenes', 'Stems access'],
      rarity: 'Rare'
    },
    {
      id: 3,
      title: 'Live Performance Moment',
      artist: 'Coldplay',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop',
      edition: '234 of 1000',
      price: 0.3,
      perks: ['Concert clip', 'Photo gallery'],
      rarity: 'Common'
    },
  ];

  const tokenomics = [
    {
      id: 'listen',
      title: 'Listen-to-Earn',
      icon: Zap,
      earned: '+125 TUNE',
      description: 'Earned from listening time this week',
      color: 'text-yellow-400'
    },
    {
      id: 'create',
      title: 'Create-to-Earn',
      icon: Award,
      earned: '+89 TUNE',
      description: 'Playlist curation rewards',
      color: 'text-purple-400'
    },
    {
      id: 'share',
      title: 'Share-to-Earn',
      icon: Users,
      earned: '+67 TUNE',
      description: 'Referral and social sharing',
      color: 'text-blue-400'
    },
    {
      id: 'stake',
      title: 'Stake Tokens',
      icon: Lock,
      earned: '+12% APY',
      description: 'Current staking rewards',
      color: 'text-green-400'
    },
  ];

  const royaltyShares = [
    {
      track: 'Blinding Lights',
      artist: 'The Weeknd',
      ownership: '0.05%',
      monthlyEarnings: 12.30,
      totalEarned: 147.60,
      streams: '2.4M',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&h=100&fit=crop'
    },
    {
      track: 'Levitating',
      artist: 'Dua Lipa',
      ownership: '0.02%',
      monthlyEarnings: 8.95,
      totalEarned: 89.50,
      streams: '1.8M',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop'
    },
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Legendary': return 'from-yellow-500 to-orange-500';
      case 'Rare': return 'from-purple-500 to-pink-500';
      case 'Common': return 'from-blue-500 to-cyan-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="h-full overflow-y-auto pb-32 bg-gradient-to-b from-[#1a1a0a] via-[#121212] to-[#0a0a1a]">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="relative">
            <Coins size={32} className="text-[#FF4E6B]" />
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full"
            />
          </div>
          <h1 className="text-3xl font-bold text-white">Web3 Music</h1>
        </div>
        <p className="text-[#B3B3B3] text-sm">Own music, earn rewards, trade collectibles</p>
      </div>

      {/* Wallet Dashboard */}
      <div className="px-6 mb-8">
        <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-2xl p-6 border border-purple-500/20">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-[#B3B3B3] text-xs mb-1">Total Portfolio Value</p>
              <h2 className="text-white text-3xl font-bold">₹{wallet.balance.toFixed(2)}</h2>
            </div>
            <TrendingUp size={32} className="text-green-400" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-black/20 rounded-xl p-3">
              <p className="text-[#B3B3B3] text-[10px] mb-1">NFTs Owned</p>
              <p className="text-white text-xl font-bold">{wallet.nfts}</p>
            </div>
            <div className="bg-black/20 rounded-xl p-3">
              <p className="text-[#B3B3B3] text-[10px] mb-1">TUNE Tokens</p>
              <p className="text-white text-xl font-bold">{wallet.tokens}</p>
            </div>
            <div className="bg-black/20 rounded-xl p-3">
              <p className="text-[#B3B3B3] text-[10px] mb-1">Royalties</p>
              <p className="text-white text-xl font-bold">₹{wallet.royalties}</p>
            </div>
          </div>
        </div>
      </div>

      {/* NFT Marketplace */}
      <div className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Music NFTs</h2>
          <button className="text-[#FF4E6B] text-sm font-semibold">View All →</button>
        </div>
        <div className="space-y-3">
          {nftCollections.map((nft) => (
            <motion.div
              key={nft.id}
              whileHover={{ scale: 1.01 }}
              className={`relative overflow-hidden rounded-xl bg-gradient-to-r ₹{getRarityColor(nft.rarity)} p-[1px]`}
            >
              <div className="bg-[#000000] rounded-xl p-4">
                <div className="flex gap-4">
                  <div className="relative">
                    <img
                      src={nft.image}
                      alt={nft.title}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-sm rounded px-2 py-0.5">
                      <p className="text-white text-[8px] font-bold">{nft.rarity}</p>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-sm mb-1">{nft.title}</h3>
                    <p className="text-[#B3B3B3] text-xs mb-2">{nft.artist}</p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {nft.perks.map((perk) => (
                        <span
                          key={perk}
                          className="px-2 py-0.5 bg-white/5 rounded text-[9px] text-[#B3B3B3] border border-white/10"
                        >
                          {perk}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[#B3B3B3] text-[9px]">Edition</p>
                        <p className="text-white text-xs font-semibold">{nft.edition}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[#B3B3B3] text-[9px]">Price</p>
                        <p className="text-white text-xs font-semibold">{nft.price} ETH</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Token Economics */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Token Rewards</h2>
        <div className="grid grid-cols-2 gap-3">
          {tokenomics.map((token) => {
            const Icon = token.icon;
            return (
              <div key={token.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
                <Icon size={20} className={`₹{token.color} mb-2`} />
                <h3 className="text-white font-semibold text-xs mb-1">{token.title}</h3>
                <p className={`₹{token.color} text-lg font-bold mb-1`}>{token.earned}</p>
                <p className="text-[#727272] text-[9px]">{token.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Royalty Shares */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Your Royalty Shares</h2>
        <div className="space-y-3">
          {royaltyShares.map((share) => (
            <div key={share.track} className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={share.image}
                  alt={share.track}
                  className="w-12 h-12 rounded-md"
                />
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-sm">{share.track}</h3>
                  <p className="text-[#B3B3B3] text-xs">{share.artist}</p>
                </div>
                <div className="text-right">
                  <p className="text-green-400 font-bold text-sm">+₹{share.monthlyEarnings}</p>
                  <p className="text-[#727272] text-[9px]">this month</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/5">
                <div>
                  <p className="text-[#B3B3B3] text-[9px] mb-1">Ownership</p>
                  <p className="text-white text-xs font-semibold">{share.ownership}</p>
                </div>
                <div>
                  <p className="text-[#B3B3B3] text-[9px] mb-1">Total Earned</p>
                  <p className="text-white text-xs font-semibold">₹{share.totalEarned}</p>
                </div>
                <div>
                  <p className="text-[#B3B3B3] text-[9px] mb-1">Streams</p>
                  <p className="text-white text-xs font-semibold">{share.streams}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Unlock Features */}
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Token-Gated Content</h2>
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-xl p-4 border border-yellow-500/20">
            <div className="flex items-start gap-3">
              <Unlock size={20} className="text-yellow-400 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-white font-semibold text-sm mb-1">Unlocked: VIP Lounge</h3>
                <p className="text-[#B3B3B3] text-xs mb-2">Access exclusive content and early releases</p>
                <p className="text-yellow-400 text-[10px]">Requires: 1000 TUNE tokens ✓</p>
              </div>
            </div>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-start gap-3">
              <Lock size={20} className="text-[#727272] flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-[#B3B3B3] font-semibold text-sm mb-1">Locked: Artist Circle</h3>
                <p className="text-[#727272] text-xs mb-2">Direct messaging with artists</p>
                <p className="text-[#727272] text-[10px]">Requires: 5000 TUNE tokens (4750 remaining)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
