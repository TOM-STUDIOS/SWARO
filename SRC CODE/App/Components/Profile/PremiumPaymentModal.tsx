import { motion } from 'motion/react';
import { Crown, CreditCard, X } from 'lucide-react';
import { useState } from 'react';

interface PremiumPaymentModalProps {
  onClose: () => void;
}

export function PremiumPaymentModal({ onClose }: PremiumPaymentModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [paymentMethod, setPaymentMethod] = useState<'gpay' | 'card' | null>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const handleGPayPayment = () => {
    alert('GPay payment integration - Opening GPay...');
    // In production, integrate with Google Pay API
  };

  const handleCardPayment = () => {
    if (!cardNumber || !expiryDate || !cvv) {
      alert('Please fill in all card details');
      return;
    }
    alert('Card payment processing...');
    // In production, integrate with payment gateway
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-gradient-to-b from-[#000000] to-[#111111] rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Crown size={32} className="text-[#FF4E6B]" />
            <h2 className="text-white text-2xl font-bold">Get Premium</h2>
          </div>
          <button onClick={onClose} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
            <X size={20} className="text-white" />
          </button>
        </div>

        {/* Plan Selection */}
        <div className="space-y-3 mb-6">
          <motion.button
            onClick={() => setSelectedPlan('monthly')}
            className={`w-full p-4 rounded-2xl border-2 transition-all ${
              selectedPlan === 'monthly'
                ? 'bg-[#FF4E6B]/20 border-[#FF4E6B]'
                : 'bg-white/5 border-white/10'
            }`}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center justify-between">
              <div className="text-left">
                <p className="text-white font-bold">Monthly Plan</p>
                <p className="text-white/60 text-sm">Cancel anytime</p>
              </div>
              <p className="text-white text-2xl font-bold">₹119</p>
            </div>
          </motion.button>

          <motion.button
            onClick={() => setSelectedPlan('yearly')}
            className={`w-full p-4 rounded-2xl border-2 transition-all relative overflow-hidden ${
              selectedPlan === 'yearly'
                ? 'bg-[#FF4E6B]/20 border-[#FF4E6B]'
                : 'bg-white/5 border-white/10'
            }`}
            whileTap={{ scale: 0.98 }}
          >
            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              Save 17%
            </div>
            <div className="flex items-center justify-between">
              <div className="text-left">
                <p className="text-white font-bold">Yearly Plan</p>
                <p className="text-white/60 text-sm">Best value</p>
              </div>
              <p className="text-white text-2xl font-bold">₹1199</p>
            </div>
          </motion.button>
        </div>

        {/* Features */}
        <div className="bg-white/5 rounded-2xl p-4 mb-6">
          <p className="text-white/60 text-sm mb-3">Premium Features:</p>
          <div className="space-y-2">
            {[
              'Ad-free music listening',
              'Download unlimited songs',
              'High quality audio (320kbps)',
              'Offline playback',
              'Unlimited skips',
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#FF4E6B] rounded-full" />
                <span className="text-white text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Method Selection */}
        <div className="space-y-3 mb-6">
          <p className="text-white/60 text-sm">Payment Method</p>

          <motion.button
            onClick={() => setPaymentMethod('gpay')}
            className={`w-full p-4 rounded-2xl border-2 transition-all ${
              paymentMethod === 'gpay'
                ? 'bg-[#FF4E6B]/20 border-[#FF4E6B]'
                : 'bg-white/5 border-white/10'
            }`}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold">G</span>
              </div>
              <span className="text-white font-medium">Google Pay</span>
            </div>
          </motion.button>

          <motion.button
            onClick={() => setPaymentMethod('card')}
            className={`w-full p-4 rounded-2xl border-2 transition-all ${
              paymentMethod === 'card'
                ? 'bg-[#FF4E6B]/20 border-[#FF4E6B]'
                : 'bg-white/5 border-white/10'
            }`}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3">
              <CreditCard size={24} className="text-white" />
              <span className="text-white font-medium">Credit/Debit Card</span>
            </div>
          </motion.button>
        </div>

        {/* Card Details */}
        {paymentMethod === 'card' && (
          <motion.div
            className="space-y-3 mb-6"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
          >
            <input
              type="text"
              placeholder="Card Number"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              maxLength={16}
              className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-white/40 focus:border-[#FF4E6B] outline-none"
            />
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="MM/YY"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                maxLength={5}
                className="flex-1 bg-white/5 border-2 border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-white/40 focus:border-[#FF4E6B] outline-none"
              />
              <input
                type="text"
                placeholder="CVV"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                maxLength={3}
                className="w-24 bg-white/5 border-2 border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-white/40 focus:border-[#FF4E6B] outline-none"
              />
            </div>
          </motion.div>
        )}

        {/* Pay Button */}
        <motion.button
          onClick={paymentMethod === 'gpay' ? handleGPayPayment : handleCardPayment}
          disabled={!paymentMethod}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-colors ${
            paymentMethod
              ? 'bg-[#FF4E6B] text-black'
              : 'bg-white/10 text-white/40 cursor-not-allowed'
          }`}
          whileTap={paymentMethod ? { scale: 0.98 } : {}}
        >
          Pay ₹{selectedPlan === 'monthly' ? '119' : '1199'}
        </motion.button>

        <p className="text-white/40 text-xs text-center mt-4">
          Secure payment powered by Stripe
        </p>
      </motion.div>
    </motion.div>
  );
}
