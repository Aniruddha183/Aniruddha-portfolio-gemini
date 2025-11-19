'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '../constants';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32 bg-dark">
      <div className="container mx-auto px-6">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
        >
            <span className="text-primary font-semibold tracking-wider uppercase text-sm">Career Path</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mt-3">Professional Journey</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative space-y-12">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-slate-800 to-slate-900 md:-translate-x-1/2"></div>

          {EXPERIENCES.map((exp, idx) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2, duration: 0.6, ease: "easeOut" }}
              className={`relative flex flex-col md:flex-row gap-8 ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-[28px] md:left-1/2 md:-translate-x-1/2 top-0 w-3 h-3 rounded-full bg-dark border-2 border-primary z-20 -translate-x-1/2 mt-6">
                 <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></div>
              </div>

              {/* Spacer for Desktop alignment */}
              <div className="flex-1 md:w-1/2"></div>
              
              {/* Content Card */}
              <div className="flex-1 md:w-1/2 pl-16 md:pl-0">
                <div className={`relative p-6 md:p-8 rounded-2xl bg-card/50 border border-white/5 hover:border-primary/20 transition-all duration-300 group ${idx % 2 === 0 ? 'md:text-right' : ''}`}>
                    
                    {/* Connector Line (Mobile only usually, but simplified here) */}
                    
                    <div className={`flex flex-col gap-2 mb-4 ${idx % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                         <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{exp.role}</h3>
                         <div className="flex items-center gap-2 text-slate-300 font-medium">
                            <Briefcase size={16} className="text-primary" />
                            <span>{exp.company}</span>
                         </div>
                         <div className={`flex flex-wrap gap-3 text-slate-500 text-sm mt-1 ${idx % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                            <span className="flex items-center gap-1"><Calendar size={14} /> {exp.period}</span>
                            <span className="flex items-center gap-1"><MapPin size={14} /> {exp.location}</span>
                         </div>
                    </div>
                    
                    <ul className={`space-y-3 ${idx % 2 === 0 ? 'md:ml-auto' : ''}`}>
                        {exp.description.map((point, i) => (
                        <li key={i} className={`text-slate-400 text-sm leading-relaxed flex gap-3 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                             <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0"></span>
                            <span>{point}</span>
                        </li>
                        ))}
                    </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;