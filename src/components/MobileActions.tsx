import React from 'react';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { motion } from 'motion/react';

export default function MobileActions() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/90 backdrop-blur-xl border-t border-slate-100 p-4 flex gap-4 shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
      <motion.a
        whileTap={{ scale: 0.95 }}
        href="tel:09755112220"
        className="flex-1 bg-brand-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-brand-900/20"
      >
        <Phone size={18} className="text-accent-400" />
        <span className="text-sm uppercase tracking-widest">Call Now</span>
      </motion.a>
      <motion.a
        whileTap={{ scale: 0.95 }}
        href="https://wa.me/919755112220"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 bg-teal-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-teal-500/20"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span className="text-sm uppercase tracking-widest">WhatsApp</span>
      </motion.a>
    </div>
  );
}
