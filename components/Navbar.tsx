'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const yOffset = -80; // Offset for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div 
          className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 ${
            scrolled 
              ? 'bg-dark/70 backdrop-blur-xl border border-white/5 shadow-lg shadow-black/10' 
              : 'bg-transparent'
          }`}
        >
            {/* Logo */}
            <a 
                href="#" 
                onClick={(e) => scrollToSection(e, '#hero')}
                className="text-xl font-heading font-bold text-white tracking-tight flex items-center gap-0.5 group"
            >
              AT<span className="text-primary group-hover:text-blue-400 transition-colors">.</span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                  <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative group"
                  >
                  {link.name}
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                  </a>
              ))}
              <a 
                  href="#contact"
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="px-5 py-2 bg-white text-dark hover:bg-slate-200 rounded-full text-sm font-bold transition-transform hover:scale-105"
              >
                  Let's Talk
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-white p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark/95 backdrop-blur-xl border-b border-white/5 overflow-hidden absolute top-full left-0 right-0 shadow-2xl"
          >
            <div className="flex flex-col px-6 py-6 gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-slate-300 hover:text-white block py-2 text-lg font-medium border-b border-white/5 last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <a 
                  href="#contact"
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="mt-2 text-center py-3 bg-primary text-white rounded-lg font-semibold"
              >
                  Let's Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;