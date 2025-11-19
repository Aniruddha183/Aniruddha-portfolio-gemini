'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION } from '../constants';
import { GraduationCap, BookOpen } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-32 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
        >
             <span className="text-primary font-semibold tracking-wider uppercase text-sm">Academic Background</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mt-2">Education</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto grid gap-6">
            {EDUCATION.map((edu, idx) => (
                <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: idx * 0.15, duration: 0.5 }}
                    className="group p-6 md:p-8 rounded-2xl bg-surface/30 border border-white/5 hover:border-primary/30 transition-all duration-300 hover:bg-surface/50 flex items-center gap-6"
                >
                    <div className="hidden md:flex h-14 w-14 rounded-full bg-primary/10 items-center justify-center text-primary shrink-0 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <GraduationCap size={28} />
                    </div>
                    <div className="flex-grow">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2">
                             <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{edu.institution}</h3>
                             <span className="text-sm font-mono text-primary/80 bg-primary/10 px-3 py-1 rounded-full w-fit">{edu.period}</span>
                        </div>
                        <p className="text-slate-200 font-medium flex items-center gap-2">
                            <BookOpen size={16} className="text-slate-500" />
                            {edu.degree}
                        </p>
                        <p className="text-slate-500 text-sm mt-2 pl-6 border-l border-slate-700 ml-1">
                            {edu.location}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Education;