import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About'
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import AnimatedCursor from './components/AnimatedCursor';


const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

function App() {
  const [activeSection, setActiveSection] = useState('home');
 



  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]')) as HTMLElement[];
    const handler = () => {
      const scrollY = window.scrollY + window.innerHeight / 2;
      const current = sections.find(section => section.offsetTop <= scrollY && section.offsetTop + section.offsetHeight > scrollY);
      if (current) setActiveSection(current.id);
    };
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);



  return (
    <div className="relative overflow-x-hidden bg-surface text-slate-100">
      <AnimatedCursor />
      <ScrollProgress />
      <Navbar sections={sections} activeSection={activeSection} />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),_transparent_16%),radial-gradient(circle_at_55%_10%,_rgba(168,85,247,0.06),_transparent_14%),radial-gradient(circle_at_80%_80%,_rgba(52,211,153,0.05),_transparent_18)]" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-4 py-4 sm:py-6">
          
         
        </div>
        <main className="space-y-24 py-4 lg:py-8">
          <section id="home">
            <Hero />
          </section>
          <section id="about">
            <About />
          </section>
          <section id="skills">
            <Skills />
          </section>
          <section id="projects">
            <Projects />
          </section>
          <section id="achievements">
            <Achievements />
          </section>
          <section id="journey">
            <Timeline />
          </section>
          <section id="contact">
            <Contact />
          </section>
        </main>
        <Footer />
      </div>
      <BackToTop />
    </div>
  );
}

export default App;
