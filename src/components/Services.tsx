import React from 'react';
import { motion } from 'motion/react';
import { 
  Stethoscope, 
  Sparkles, 
  Zap, 
  Activity, 
  Smile, 
  Shield 
} from 'lucide-react';

const services = [
  {
    title: 'Root Canal Treatment',
    description: 'Painless and precise root canal procedures to save your natural teeth.',
    icon: Activity,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Teeth Cleaning',
    description: 'Professional scaling and polishing for a fresh, healthy mouth.',
    icon: Stethoscope,
    color: 'bg-teal-50 text-teal-600',
  },
  {
    title: 'Teeth Whitening',
    description: 'Brighten your smile with our advanced whitening technology.',
    icon: Sparkles,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Dental Implants',
    description: 'Permanent solutions for missing teeth with high-quality implants.',
    icon: Shield,
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    title: 'Braces & Aligners',
    description: 'Straighten your teeth with traditional braces or invisible aligners.',
    icon: Zap,
    color: 'bg-purple-50 text-purple-600',
  },
  {
    title: 'General Dentistry',
    description: 'Comprehensive checkups, fillings, and preventive care for all ages.',
    icon: Smile,
    color: 'bg-rose-50 text-rose-600',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-32">
      <div className="section-padding">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent-600 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block"
            >
              Excellence in Care
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-display font-bold text-brand-900 leading-tight"
            >
              Our Specialized <br /> <span className="text-brand-900/30">Dental Services</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-sm text-lg leading-relaxed font-medium"
          >
            We combine clinical expertise with a gentle touch to provide the most advanced dental solutions available today.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-brand-50/50 p-10 rounded-[48px] transition-all duration-500 hover:bg-brand-900 hover:-translate-y-3"
            >
              <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-10 transition-all duration-500 group-hover:bg-accent-500 group-hover:text-white`}>
                <service.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-brand-900 mb-4 transition-colors duration-500 group-hover:text-white">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed transition-colors duration-500 group-hover:text-brand-200/70 mb-8">
                {service.description}
              </p>
              
              <a 
                href="#contact"
                className="inline-flex items-center gap-3 text-brand-900 font-bold text-xs uppercase tracking-widest transition-all duration-500 group-hover:text-accent-400 group-hover:gap-5"
              >
                Discover More
                <span className="text-xl">→</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
