import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiCodeforces, SiCodechef } from 'react-icons/si';

const roles = ['Full Stack Developer', 'Competitive Programmer', 'AI Enthusiast', 'System Design Learner'];

const socialLinks = [
  { href: 'https://github.com/AbhinavY0318', label: 'GitHub', icon: FaGithub },
  { href: 'https://linkedin.com/in/siva-naga-sai-abhinav-yellapragada-378769292', label: 'LinkedIn', icon: FaLinkedin },
  { href: 'https://leetcode.com/u/Y_ABHINAV/', label: 'LeetCode', icon: SiLeetcode },
  { href: 'https://codeforces.com/profile/Abhi0318', label: 'Codeforces', icon: SiCodeforces },
  { href: 'https://www.codechef.com/users/abhiy031805', label: 'CodeChef', icon: SiCodechef },
];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[index];
    const timeout = setTimeout(() => {
      setDisplayed((prev) => {
        const nextValue = isDeleting ? currentRole.slice(0, prev.length - 1) : currentRole.slice(0, prev.length + 1);
        return nextValue;
      });
      if (!isDeleting && displayed === currentRole) {
        setTimeout(() => setIsDeleting(true), 800);
      } else if (isDeleting && displayed === '') {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % roles.length);
      }
    }, isDeleting ? 90 : 120);
    return () => clearTimeout(timeout);
  }, [displayed, index, isDeleting]);

  const gradientClasses = useMemo(() => 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-violet-300 to-fuchsia-300', []);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-2xl sm:p-12">
      <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="absolute inset-x-0 top-0 h-44 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.14),_transparent_18%)] blur-3xl" />
      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div className="space-y-6">
          <div className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">Hello, I am</div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Yellapragada Siva Naga Sai Abhinav
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
            Building scalable full-stack systems, AI-native applications, and polished experiences with modern engineering and performance-first design.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:bg-cyan-300">
              View Projects
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/40 hover:bg-white/10">
              Download Resume
            </a>
          </div>
        </div>
        <div className="rounded-[2rem] border border-cyan-400/10 bg-slate-950/40 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
          <div className="space-y-4">
            <div className="rounded-3xl border border-white/10 bg-surface2/90 p-5 text-sm text-slate-300">
              <div className="text-xs uppercase tracking-[0.32em] text-cyan-300/70">Featured Role</div>
              <div className="mt-4 text-xl font-semibold text-slate-50">{displayed || roles[0]}</div>
            </div>
            <div className="grid gap-3 text-slate-300 sm:grid-cols-2">
              {['MERN', 'AI', 'System Design', 'DSA'].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm transition hover:border-cyan-400/20 hover:bg-cyan-400/5">
                  {item}
                </div>
              ))}
            </div>
            <div className="rounded-3xl border border-white/10 bg-surface/90 p-4 text-sm text-slate-300">
              <div className="mb-3 text-xs uppercase tracking-[0.3em] text-cyan-300/70">Social links</div>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map(({ href, icon: Icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100 transition hover:border-cyan-400/30 hover:bg-cyan-400/10">
                    <Icon className="h-5 w-5" aria-label={label} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
