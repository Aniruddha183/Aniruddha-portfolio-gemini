'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUp, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="py-32 bg-dark border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-4xl md:text-7xl font-heading font-bold text-white mb-8 tracking-tight leading-tight">
                    Ready to start a <br />
                    <span className="text-primary">project?</span>
                </h2>
                <p className="text-slate-400 text-lg mb-12 leading-relaxed max-w-xl mx-auto">
                    I'm always open to discussing product design work or partnership opportunities. Let's build something amazing together.
                </p>

                <motion.a 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black rounded-full font-bold text-lg hover:bg-slate-200 transition-all shadow-lg shadow-white/5"
                >
                    <Mail size={20} /> 
                    Say Hello
                </motion.a>
            </motion.div>
        </div>

        <div className="mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row gap-8 items-center">
                <a href="#" className="text-xl font-bold text-white">AT.</a>
                <p className="text-slate-600 text-sm">
                    © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
                </p>
            </div>
            
            <motion.button 
                whileHover={{ y: -5 }}
                onClick={scrollToTop}
                className="p-4 bg-surface border border-white/5 rounded-full text-slate-400 hover:text-white hover:border-white/20 transition-all"
                aria-label="Scroll to top"
            >
                <ArrowUp size={20} />
            </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Contact;