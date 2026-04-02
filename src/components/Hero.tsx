import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, Star, ShieldCheck, Clock, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-full lg:w-1/2 h-full bg-brand-50/50 rounded-bl-[120px] hidden lg:block" />
      <div className="absolute top-1/3 left-10 -z-10 w-[500px] h-[500px] bg-accent-100 rounded-full blur-[120px] opacity-30" />
      
      <div className="section-padding w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-3 bg-white border border-brand-100 px-5 py-2 rounded-full shadow-sm mb-8">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-brand-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1 text-amber-500">
                <Star size={14} fill="currentColor" />
                <span className="text-xs font-bold text-brand-900">4.8 Rating</span>
              </div>
              <div className="w-px h-4 bg-slate-200" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">89+ Reviews</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold text-brand-900 leading-[0.95] mb-8 tracking-tight">
              Crafting <span className="text-accent-600 italic font-serif font-normal">Perfect</span> Smiles.
            </h1>
            
            <p className="text-xl text-slate-500 mb-12 max-w-lg leading-relaxed font-medium">
              Experience the pinnacle of dental excellence in Indore. We blend advanced technology with artistic precision for your comfort.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <a
                href="#contact"
                className="bg-brand-900 text-white px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-800 transition-all shadow-2xl shadow-brand-900/20 active:scale-95 flex items-center justify-center gap-3"
              >
                <Calendar size={18} className="text-accent-400" />
                Schedule Visit
              </a>
              <a
                href="tel:09755112220"
                className="bg-white text-brand-900 border border-slate-200 px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                <Phone size={18} className="text-accent-600" />
                Contact Us
              </a>
            </div>
            
            <div className="mt-16 flex items-center gap-12">
              <div className="flex flex-col">
                <span className="text-3xl font-display font-bold text-brand-900">10+</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Years of Trust</span>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div className="flex flex-col">
                <span className="text-3xl font-display font-bold text-brand-900">Modern</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Equipment</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[60px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.1)] aspect-[4/5] lg:aspect-[5/6] group">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1468&auto=format&fit=crop"
                alt="Empire Dental Studio"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-transparent opacity-60" />
              
              {/* Overlay Content */}
              <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-[32px] text-white">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent-400 mb-2">Next Gen Clinic</p>
                <h3 className="text-2xl font-display font-bold">Painless Procedures, Guaranteed.</h3>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-200 rounded-full blur-3xl opacity-40 -z-10" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-200 rounded-full blur-3xl opacity-30 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
