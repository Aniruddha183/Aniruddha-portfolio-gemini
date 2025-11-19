'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { SKILLS } from '../constants';
import { 
  Code2, 
  LayoutTemplate, 
  Database, 
  CloudCog, 
  AppWindow
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  "Languages": <Code2 size={40} strokeWidth={1.5} />,
  "Frameworks": <AppWindow size={40} strokeWidth={1.5} />,
  "Databases": <Database size={40} strokeWidth={1.5} />,
  "DevOps & Cloud": <CloudCog size={40} strokeWidth={1.5} />
};

const colorMap: Record<string, string> = {
  "Languages": "text-blue-400 group-hover:text-blue-300",
  "Frameworks": "text-violet-400 group-hover:text-violet-300",
  "Databases": "text-emerald-400 group-hover:text-emerald-300",
  "DevOps & Cloud": "text-orange-400 group-hover:text-orange-300"
};

const gradientMap: Record<string, string> = {
  "Languages": "from-blue-500/20 to-cyan-500/5",
  "Frameworks": "from-violet-500/20 to-fuchsia-500/5",
  "Databases": "from-emerald-500/20 to-teal-500/5",
  "DevOps & Cloud": "from-orange-500/20 to-red-500/5"
};

const Skills: React.FC = () => {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    show: { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: { type: "spring", stiffness: 50, damping: 15 }
    }
  };

  return (
    <section id="skills" className="py-32 bg-dark relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20">
             <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block"
            >
                My Arsenal
            </motion.span>
            <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-heading font-bold text-white mb-6"
            >
                Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Expertise</span>
            </motion.h2>
            <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto"
            >
                I bring a comprehensive stack to the table, seamlessly bridging the gap between robust backend architecture and intuitive frontend design.
            </motion.p>
        </div>

        <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto"
        >
            {SKILLS.map((category, idx) => (
                <motion.div 
                    key={category.name}
                    variants={item}
                    className={`group relative p-8 rounded-3xl border border-white/5 bg-card/30 backdrop-blur-sm hover:border-white/10 transition-all duration-500 overflow-hidden hover:shadow-2xl hover:shadow-black/20 ${idx === 0 || idx === 3 ? 'md:col-span-2' : ''}`}
                >
                    {/* Dynamic Gradient Background on Hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${gradientMap[category.name]} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
                    
                    {/* Large Background Icon */}
                    <div className={`absolute -bottom-10 -right-10 opacity-5 group-hover:opacity-10 transition-all duration-500 transform group-hover:scale-110 group-hover:-rotate-12 ${colorMap[category.name]}`}>
                         {React.cloneElement(iconMap[category.name] as React.ReactElement<any>, { size: 200 })}
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-8">
                            <div className={`p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-inner ${colorMap[category.name]} transition-colors duration-300`}>
                                {iconMap[category.name]}
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white tracking-tight">{category.name}</h3>
                                <div className="h-1 w-12 bg-white/10 rounded-full mt-2 overflow-hidden">
                                    <div className={`h-full w-0 group-hover:w-full transition-all duration-700 ease-out bg-current opacity-50`} />
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-3">
                            {category.skills.map((skill) => (
                                <span 
                                    key={skill}
                                    className="px-4 py-2 bg-dark/60 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 hover:border-white/20 rounded-xl text-sm font-medium transition-all duration-300 cursor-default shadow-sm"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;