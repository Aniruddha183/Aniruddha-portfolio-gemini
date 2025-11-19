'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ArrowUpRight, Layers } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 bg-dark relative">
       <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
       
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
        >
            <div>
                <span className="text-primary font-semibold tracking-wider uppercase text-sm">Portfolio</span>
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mt-2">Featured Projects</h2>
            </div>
            <div className="max-w-md">
                <p className="text-slate-400">
                    A selection of projects that showcase my passion for building robust, scalable, and user-centric applications.
                </p>
            </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
              className="group relative bg-card rounded-3xl border border-white/5 hover:border-primary/30 overflow-hidden flex flex-col hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
            >
              {/* Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <div className="p-8 flex flex-col h-full z-10">
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-white/5 rounded-xl text-white group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                            <Layers size={20} />
                        </div>
                        <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                            {project.title}
                        </h3>
                    </div>
                    {project.link && (
                         <a 
                            href={project.link} 
                            className="p-3 bg-white/5 rounded-full text-white hover:bg-white hover:text-black transition-all transform hover:rotate-45"
                            title="View Project"
                        >
                            <ArrowUpRight size={20} />
                        </a>
                    )}
                </div>

                <p className="text-slate-400 text-base mb-8 leading-relaxed flex-grow">
                    {project.description[0]}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t) => (
                        <span key={t} className="px-3 py-1 text-xs font-medium text-slate-300 bg-white/5 rounded-full border border-white/5 group-hover:border-white/10 transition-colors">
                            {t}
                        </span>
                    ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;