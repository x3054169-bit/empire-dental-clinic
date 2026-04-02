import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    text: "Best clinic, nice setup, clean and hygienic. Doctor behaviour is very good. Highly recommended for any dental issues.",
    author: "Rahul Sharma",
    rating: 5,
    date: "2 months ago",
  },
  {
    text: "Excellent work for root canal treatment. Very professional and caring. The process was completely painless and smooth.",
    author: "Priya Verma",
    rating: 5,
    date: "1 month ago",
  },
  {
    text: "Great experience with advanced dental care and proper guidance. The staff is very polite and the clinic is very modern.",
    author: "Amit Jain",
    rating: 5,
    date: "3 weeks ago",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-brand-950 py-32 overflow-hidden relative">
      {/* Background textures */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#3a5171_0%,transparent_70%)]" />
      </div>

      <div className="section-padding relative z-10">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent-400 font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block"
          >
            Patient Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-display font-bold text-white mt-4"
          >
            Voices of <span className="text-accent-500 italic font-serif font-normal">Satisfaction</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-[48px] flex flex-col h-full group hover:bg-white/10 transition-all duration-500"
            >
              <div className="flex gap-1 text-accent-500 mb-8 transition-transform duration-500 group-hover:scale-105 origin-left">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              
              <div className="relative mb-10">
                <Quote className="absolute -top-6 -left-6 text-accent-500/10" size={64} />
                <p className="text-brand-100/80 text-xl leading-relaxed relative z-10 font-medium">
                  "{review.text}"
                </p>
              </div>
              
              <div className="mt-auto flex items-center gap-5">
                <div className="w-14 h-14 bg-accent-500 rounded-2xl flex items-center justify-center text-brand-900 font-display font-bold text-2xl">
                  {review.author[0]}
                </div>
                <div>
                  <p className="font-bold text-white text-lg tracking-tight">{review.author}</p>
                  <p className="text-accent-500/60 text-xs font-bold uppercase tracking-widest mt-1">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-24 text-center">
          <a 
            href="https://www.google.com/search?q=EMPIRE+DENTAL+CLINIC+Indore+reviews" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 text-accent-400 font-bold text-xs uppercase tracking-[0.2em] hover:text-white transition-all"
          >
            View all Google reviews
            <span className="text-2xl transition-transform group-hover:translate-x-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
