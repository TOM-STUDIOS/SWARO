import { motion } from 'motion/react';
import { ChevronLeft, Camera } from 'lucide-react';
import { useState } from 'react';
import profileImage from '../../../imports/WhatsApp_Image_2026-05-18_at_1.12.32_PM.jpeg';

interface EditProfileScreenProps {
  user: {
    name: string;
    email: string;
    phone?: string;
  };
  onBack: () => void;
  onSave: (updatedUser: { name: string; email: string; phone?: string }) => void;
}

export function EditProfileScreen({ user, onBack, onSave }: EditProfileScreenProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || '');

  const handleSave = () => {
    onSave({ name, email, phone: phone || undefined });
    onBack();
  };

  return (
    <div className="h-full overflow-y-auto pb-28 bg-gradient-to-b from-[#000000] via-[#111111] to-[#000000]">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center">
            <ChevronLeft size={24} className="text-white" />
          </button>
          <h1 className="text-white font-semibold text-lg">Edit Profile</h1>
          <div className="w-10" />
        </div>

        {/* Profile Picture */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <img
              src={profileImage}
              alt={name}
              className="w-32 h-32 rounded-full border-4 border-[#FF4E6B]/30 object-cover grayscale"
            />
            <button className="absolute bottom-0 right-0 w-10 h-10 bg-[#FF4E6B] rounded-full flex items-center justify-center border-4 border-[#000000]">
              <Camera size={18} className="text-black" />
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <div>
            <label className="text-white/60 text-sm mb-2 block">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-4 py-3 text-white focus:border-[#FF4E6B] outline-none transition-colors"
            />
          </div>

          <div>
            <label className="text-white/60 text-sm mb-2 block">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-4 py-3 text-white focus:border-[#FF4E6B] outline-none transition-colors"
            />
          </div>

          <div>
            <label className="text-white/60 text-sm mb-2 block">Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-4 py-3 text-white focus:border-[#FF4E6B] outline-none transition-colors"
            />
          </div>
        </div>

        {/* Save Button */}
        <motion.button
          onClick={handleSave}
          className="w-full mt-8 bg-[#FF4E6B] text-black py-4 rounded-2xl font-bold"
          whileTap={{ scale: 0.98 }}
        >
          Save Changes
        </motion.button>
      </div>
    </div>
  );
}
