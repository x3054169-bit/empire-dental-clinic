import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [isSubscribed, setIsSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  return (
    <footer className="bg-brand-950 text-white pt-32 pb-12">
      <div className="section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-accent-500 rounded-xl flex items-center justify-center text-brand-900 font-display font-bold text-2xl transition-transform group-hover:scale-110">
                E
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-none tracking-tight">EMPIRE</span>
                <span className="text-[10px] font-bold text-accent-500 tracking-[0.3em] uppercase mt-1">Dental Studio</span>
              </div>
            </a>
            <p className="text-brand-100/60 leading-relaxed font-medium">
              A sanctuary for advanced dentistry in Indore. We redefine the dental experience through luxury, technology, and care.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-accent-500 hover:text-brand-900 transition-all duration-300"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8 tracking-tight">Studio Links</h4>
            <ul className="space-y-5">
              {[
                { name: 'Home', href: '#' },
                { name: 'Services', href: '#services' },
                { name: 'About Us', href: '#about' },
                { name: 'Reviews', href: '#reviews' },
                { name: 'Contact', href: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-brand-100/40 hover:text-accent-400 transition-colors font-bold text-sm uppercase tracking-widest">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8 tracking-tight">Specialties</h4>
            <ul className="space-y-5">
              {['Root Canal', 'Teeth Whitening', 'Dental Implants', 'Braces', 'Cleaning'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-brand-100/40 hover:text-accent-400 transition-colors font-bold text-sm uppercase tracking-widest">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8 tracking-tight">Concierge</h4>
            <p className="text-brand-100/60 mb-8 font-medium">Join our circle for exclusive dental health insights.</p>
            {isSubscribed ? (
              <motion.p 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-accent-400 font-bold text-sm uppercase tracking-widest"
              >
                Welcome to the circle.
              </motion.p>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-4">
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 w-full transition-all"
                />
                <button type="submit" className="w-full bg-accent-500 text-brand-900 px-6 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-accent-400 transition-colors">
                  Join Now
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-brand-100/20 text-[10px] font-bold uppercase tracking-[0.2em]">
            © {currentYear} Empire Dental Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-brand-100/20 text-[10px] font-bold uppercase tracking-[0.2em]">
            <span>Crafted with</span>
            <Heart size={12} className="text-accent-500" />
            <span>in Indore</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
