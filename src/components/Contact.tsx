import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 bg-[#FCFCFD]">
      <div className="section-padding">
        <div className="grid lg:grid-cols-2 gap-24">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent-600 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block"
            >
              Get in Touch
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-display font-bold text-brand-900 leading-tight mb-10"
            >
              Begin Your <br /> <span className="text-brand-900/30">Smile Journey.</span>
            </motion.h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-accent-600 shadow-sm border border-slate-100 transition-all group-hover:bg-brand-900 group-hover:text-white">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us Directly</p>
                  <p className="text-xl font-bold text-brand-900">097551 12220</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-accent-600 shadow-sm border border-slate-100 transition-all group-hover:bg-brand-900 group-hover:text-white">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Visit Our Studio</p>
                  <p className="text-lg font-bold text-brand-900 leading-tight">
                    Mahakal Chouraha, 131-M, Khatiwala Tank, Indore, MP 452014
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-accent-600 shadow-sm border border-slate-100 transition-all group-hover:bg-brand-900 group-hover:text-white">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Studio Hours</p>
                  <p className="text-lg font-bold text-brand-900">Mon - Sat: 10:00 AM - 8:00 PM</p>
                  <p className="text-sm font-medium text-slate-500 mt-1">Sunday: By Appointment Only</p>
                </div>
              </div>
            </div>
            
            <div className="mt-16">
              <a
                href="https://wa.me/919755112220"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-teal-50 text-teal-600 px-8 py-4 rounded-2xl font-bold hover:bg-teal-100 transition-all"
              >
                <WhatsAppIcon className="w-6 h-6" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[48px] shadow-[0_40px_100px_rgba(0,0,0,0.06)] border border-slate-50"
          >
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Send size={32} />
                  </div>
                  <h3 className="text-3xl font-display font-bold text-brand-900 mb-4">Request Received</h3>
                  <p className="text-slate-500 mb-10 font-medium">Our concierge will contact you shortly to confirm your appointment.</p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-brand-900 font-bold text-sm uppercase tracking-widest hover:text-accent-600 transition-colors"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Full Name</label>
                      <input
                        required
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-brand-50 border-none rounded-2xl px-6 py-4 text-brand-900 placeholder:text-slate-300 focus:ring-2 focus:ring-accent-500 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Phone Number</label>
                      <input
                        required
                        type="tel"
                        placeholder="+91 00000 00000"
                        className="w-full bg-brand-50 border-none rounded-2xl px-6 py-4 text-brand-900 placeholder:text-slate-300 focus:ring-2 focus:ring-accent-500 transition-all"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Service Required</label>
                    <select className="w-full bg-brand-50 border-none rounded-2xl px-6 py-4 text-brand-900 focus:ring-2 focus:ring-accent-500 transition-all appearance-none">
                      <option>General Consultation</option>
                      <option>Root Canal Treatment</option>
                      <option>Teeth Whitening</option>
                      <option>Dental Implants</option>
                      <option>Orthodontics</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Message (Optional)</label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your concern..."
                      className="w-full bg-brand-50 border-none rounded-2xl px-6 py-4 text-brand-900 placeholder:text-slate-300 focus:ring-2 focus:ring-accent-500 transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    disabled={isLoading}
                    type="submit"
                    className="w-full bg-brand-900 text-white py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-800 transition-all shadow-xl shadow-brand-900/20 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={18} className="text-accent-400" />
                        Request Appointment
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
