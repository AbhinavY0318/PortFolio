import { motion } from 'framer-motion';

const achievements = [
  { title: 'CodeChef 3-Star', description: 'Consistently solved medium and hard problems with an organized practice plan.' },
  { title: 'LeetCode Max Rating 1779', description: 'Strong problem-solving skills across algorithms, graphs, and optimization.' },
  { title: 'Hackathon Finalist', description: 'Delivered a polished product with rapid prototyping and collaborative delivery.(TravelNest Project-Ideaverse 2026 Hackathon Top 3 and Team Lead)' },
  { title: 'Competitive Programming Ranks', description: 'Demonstrated speed and accuracy in multiple contests and regional events.' },
];

const Achievements = () => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-2xl sm:p-10">
    <div className="space-y-8">
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Achievements</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-4xl">Recognition from coding and product competitions.</h2>
        <p className="mt-4 text-lg leading-8 text-slate-300">A timeline of achievements that show problem-solving excellence, system design depth, and execution quality.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {achievements.map((item) => (
          <div key={item.title} className="rounded-[2rem] border border-white/10 bg-surface2/95 p-6 shadow-xl shadow-cyan-500/10 transition hover:-translate-y-1">
            <div className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">{item.title}</div>
            <p className="mt-4 text-slate-300">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

export default Achievements;
