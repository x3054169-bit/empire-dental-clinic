import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Star, Award } from 'lucide-react';

const features = [
  'Experienced dentist',
  'Modern equipment',
  'Clean & hygienic clinic',
  'Patient-friendly approach',
  'High success rate',
  'Affordable pricing',
];

export default function About() {
  return (
    <section id="about" className="py-32 overflow-hidden bg-brand-50/30">
      <div className="section-padding">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="rounded-[60px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.08)] relative z-10 aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop"
                alt="Empire Dental Studio Professional Care"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="absolute -bottom-12 -right-12 bg-white p-10 rounded-[40px] shadow-[0_30px_60px_rgba(0,0,0,0.1)] border border-slate-50 z-20 max-w-[280px]">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center text-accent-600">
                  <Award size={24} />
                </div>
                <p className="text-3xl font-display font-bold text-brand-900">4.8</p>
              </div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Google Rating</p>
              <div className="flex gap-1 text-accent-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent-200 rounded-full blur-[120px] opacity-20 -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-accent-600 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Our Philosophy</span>
            <h2 className="text-5xl md:text-6xl font-display font-bold text-brand-900 mt-4 mb-10 leading-[1.1]">
              Where Artistry Meets <br /> <span className="text-accent-600 italic font-serif font-normal">Clinical</span> Excellence.
            </h2>
            <p className="text-xl text-slate-500 leading-relaxed mb-10 font-medium">
              EMPIRE DENTAL STUDIO represents a new era of dentistry. We believe that every smile is a unique masterpiece, deserving of the most meticulous care and advanced aesthetic techniques.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-4 group">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-accent-600 shadow-sm border border-slate-100 transition-transform group-hover:scale-110">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="font-bold text-brand-900 text-sm tracking-tight">{feature}</span>
                </div>
              ))}
            </div>
            
            <a
              href="#contact"
              className="inline-flex items-center gap-4 bg-brand-900 text-white px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-800 transition-all shadow-xl hover:shadow-brand-900/20 active:scale-95"
            >
              Experience the Difference
              <span className="text-xl">→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
