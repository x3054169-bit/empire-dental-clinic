import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Calendar, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-6',
        isScrolled ? 'py-4' : 'py-8'
      )}
    >
      <div 
        className={cn(
          "max-w-7xl mx-auto flex items-center justify-between px-6 py-3 transition-all duration-500 rounded-full",
          isScrolled ? "bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20" : "bg-transparent"
        )}
      >
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-brand-900 rounded-xl flex items-center justify-center text-accent-400 font-display font-bold text-xl transition-transform group-hover:scale-110">
            E
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl leading-none tracking-tight text-brand-900">EMPIRE</span>
            <span className="text-[9px] font-bold text-accent-600 tracking-[0.3em] uppercase mt-0.5">Dental Studio</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[13px] font-bold text-brand-900/60 hover:text-brand-900 tracking-wider uppercase transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="tel:09755112220"
            className="flex items-center gap-2 text-sm font-bold text-brand-900 hover:text-accent-600 transition-colors"
          >
            <Phone size={16} className="text-accent-500" />
            097551 12220
          </a>
          <a
            href="#contact"
            className="bg-brand-900 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-800 transition-all shadow-lg hover:shadow-brand-900/20 active:scale-95 flex items-center gap-2"
          >
            <Calendar size={16} className="text-accent-400" />
            Book Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-brand-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-full left-6 right-6 mt-4 bg-white rounded-[32px] shadow-[0_30px_60px_rgba(0,0,0,0.12)] p-8 md:hidden flex flex-col gap-6 border border-slate-100"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xl font-bold text-brand-900 hover:text-accent-600 py-2 border-b border-slate-50 last:border-0"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-4">
              <a
                href="tel:09755112220"
                className="flex items-center justify-center gap-3 bg-brand-50 text-brand-900 py-5 rounded-2xl font-bold"
              >
                <Phone size={20} className="text-accent-600" />
                Call Now
              </a>
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-3 bg-brand-900 text-white py-5 rounded-2xl font-bold"
              >
                <Calendar size={20} className="text-accent-400" />
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
