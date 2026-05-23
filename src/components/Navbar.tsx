import { motion } from 'framer-motion';
import { HiMenuAlt3 } from 'react-icons/hi';
import { useState } from 'react';

type NavLink = { id: string; label: string };

interface NavbarProps {
  sections: NavLink[];
  activeSection: string;
}

const Navbar = ({ sections, activeSection }: NavbarProps) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="fixed left-0 right-0 top-0 z-40 mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-10 backdrop-blur-xl">
      <div className="rounded-3xl border border-white/10 bg-surface/80 px-4 py-3 text-sm font-semibold text-slate-100 shadow-glow backdrop-blur-xl">
        Abhinav.
      </div>
      <div className="hidden items-center gap-6 md:flex">
        {sections.map(section => (
          <a key={section.id} href={`#${section.id}`} className={`text-sm transition ${activeSection === section.id ? 'text-cyan-300' : 'text-slate-300 hover:text-cyan-200'}`}>
            {section.label}
          </a>
        ))}
      </div>
      <button className="inline-flex items-center rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-slate-100 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        <HiMenuAlt3 className="h-5 w-5" />
      </button>
      {open && (
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="absolute right-6 top-20 z-50 w-56 rounded-3xl border border-white/10 bg-surface/95 p-4 shadow-2xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {sections.map(section => (
              <a key={section.id} href={`#${section.id}`} className={`rounded-2xl px-4 py-3 text-sm transition ${activeSection === section.id ? 'bg-cyan-500/10 text-cyan-200' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`} onClick={() => setOpen(false)}>
                {section.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
