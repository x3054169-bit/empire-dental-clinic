import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    question: "Is root canal treatment painful?",
    answer: "No, with modern anesthesia and techniques, root canal treatment is as comfortable as getting a filling. Our experts ensure a painless experience."
  },
  {
    question: "How often should I visit for teeth cleaning?",
    answer: "We recommend a professional cleaning every 6 months to maintain optimal oral hygiene and prevent gum diseases."
  },
  {
    question: "Do you offer invisible aligners?",
    answer: "Yes, we provide advanced invisible aligner treatments for those who want to straighten their teeth without traditional metal braces."
  },
  {
    question: "What should I do in a dental emergency?",
    answer: "Call us immediately at 097551 12220. We prioritize emergency cases to provide quick relief from pain or trauma."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="py-32 bg-white">
      <div className="section-padding">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent-600 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block"
            >
              Common Questions
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-display font-bold text-brand-900 leading-tight mb-8"
            >
              Curious About <br /> <span className="text-brand-900/30">Your Visit?</span>
            </motion.h2>
            <p className="text-xl text-slate-500 leading-relaxed font-medium max-w-md">
              We believe in transparency and patient education. Here are some of the most frequent inquiries we receive.
            </p>
            
            <div className="mt-12 p-8 bg-brand-50 rounded-[32px] border border-brand-100">
              <p className="text-brand-900 font-bold mb-2">Still have questions?</p>
              <p className="text-slate-500 text-sm mb-6">Our team is ready to assist you with any specific concerns.</p>
              <a href="tel:09755112220" className="text-accent-600 font-bold text-sm uppercase tracking-widest hover:text-accent-700 transition-colors">
                Call our desk →
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "rounded-[32px] transition-all duration-500 overflow-hidden border",
                  openIndex === index 
                    ? "bg-brand-900 border-brand-900 shadow-2xl shadow-brand-900/20" 
                    : "bg-white border-slate-100 hover:border-brand-200"
                )}
              >
                <button
                  className="w-full px-8 py-7 text-left flex items-center justify-between gap-4"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className={cn(
                    "font-bold text-lg tracking-tight transition-colors duration-500",
                    openIndex === index ? "text-white" : "text-brand-900"
                  )}>
                    {faq.question}
                  </span>
                  <span className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500",
                    openIndex === index ? "bg-accent-500 text-brand-900 rotate-45" : "bg-brand-50 text-brand-900"
                  )}>
                    <Plus size={18} />
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-8 pb-8 text-brand-100/70 leading-relaxed font-medium">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
