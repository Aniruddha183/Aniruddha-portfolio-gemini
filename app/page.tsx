import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Education from '../components/Education';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen bg-dark text-slate-200 font-sans">
      <Navbar />
      <Hero />
      <div id="about">
        <Skills />
      </div>
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </main>
  );
}