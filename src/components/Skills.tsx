import { motion } from 'framer-motion';

const categories = [
  {
    title: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind', 'Framer Motion', 'HTML5'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'NestJS', 'MongoDB', 'PostgreSQL'],
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'Redis', 'Prisma', 'NeonDB'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Vercel', 'Docker', 'GitHub Actions', 'Firebase'],
  },
  {
    title: 'AI / ML',
    items: ['OpenAI', 'Gemini', 'TensorFlow', 'PyTorch', 'LangChain'],
  },
];

const Skills = () => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-2xl sm:p-10">
    <div className="space-y-8">
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Skills</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-4xl">Technical expertise with polished delivery.</h2>
        <p className="mt-4 text-lg leading-8 text-slate-300">Modern toolsets for building responsive systems, AI experiences, and developer-grade products.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category, index) => (
          <motion.div key={category.title} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 180 }} className="rounded-[2rem] border border-white/10 bg-surface2/95 p-6 shadow-xl shadow-cyan-500/10">
            <h3 className="text-xl font-semibold text-slate-50">{category.title}</h3>
            <div className="mt-5">
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span key={item} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </motion.div>
);

export default Skills;
