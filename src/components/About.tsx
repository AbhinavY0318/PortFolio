import { motion } from 'framer-motion';

const stats = [
  { label: 'CGPA', value: '9.26(Until 5th sem)' },
{ label: 'DSA', value: 'Solved Over 800 Questions' },
  { label: 'Projects', value: '3+' },
];

const About = () => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-2xl sm:p-10">
    <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
      <div className="space-y-6">
        <div className="flex items-center gap-3 text-cyan-300">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">About me</p>
        </div>
        <div>
          <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">Professional introduction</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
            I am a full stack developer from IIIT Sri City with a passion for building scalable systems, AI-powered applications, and elegant product experiences. My core strengths include data structures and algorithms, backend architecture, modern frontend development, and system design(basics).
          </p>
        </div>
          <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-surface2/90 p-6">
            <p className="text-sm text-cyan-300">Education</p>
            <p className="mt-3 text-lg font-semibold text-slate-100">B.Tech CSE, IIIT Sri City <span className="text-sm text-slate-300">(2023 — 2027)</span></p>
            <p className="mt-2 text-sm text-slate-300">CGPA: 9.26(Until 5th sem)</p>
            <div className="mt-4 text-sm text-slate-300">
              <div>Sri Chaitanya Junior College, Guntur (2021 — 2023) — 97.9%</div>
              <div>Ushodaya English Medium School, Class 10 (2019 — 2021) — 95%</div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-surface2/90 p-6">
            <p className="text-sm text-cyan-300">Interests</p>
            <p className="mt-3 text-lg font-semibold text-slate-100">Scalable systems, AI applications, product engineering</p>
          </div>
        </div>
      </div>
      <div className="space-y-5 rounded-[2rem] border border-cyan-400/10 bg-surface2/95 p-6 shadow-2xl shadow-cyan-500/10">
        <h3 className="text-xl font-semibold text-slate-50">Key achievements</h3>
        <div className="grid gap-4">
          {stats.map((item) => (
            <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold text-slate-100">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

export default About;
