import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'SmartExchange',
    description: 'A MERN ecommerce platform with JWT authentication, RBAC, and inventory workflow automation for a polished shopping experience.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT','Docker','Redis'],
    live: 'https://fdfed-mauve.vercel.app',
    repo: 'https://github.com/AbhinavY0318/SmartExchange',
  },
  {
    title: 'API Gateway',
    description: 'A microservices gateway with Redis caching, rate limiting, and metrics to reduce latency to under 20ms.',
    tags: ['Node.js', 'Redis', 'API Gateway', 'Tocken Bucket Rate Limiting', 'LRU Cache'],
    live: 'https://github.com/AbhinavY0318/APIGateway',
    repo: 'https://github.com/AbhinavY0318/APIGateway',
  },
  {
    title: 'TravelNest-(Ideaverse-2026 Hackathon Project (Finished in Top 3)',
    description: 'AI travel planner with Overpass routing, OSRM navigation, and Gemini-driven recommendations for immersive itineraries.',
    tags: ['React', 'GeminiAI', 'Clerk', 'OSRM', 'Overpass API'],
    live: 'https://travel-nest-idea-verse-client-opal.vercel.app/',
    repo: 'https://github.com/AbhinavY0318/TravelNest-IdeaVerse',
  },
  {
    title: 'QuantumQuisine',
    description: 'AI recipe platform built with Next.js, Strapi CMS, Gemini API, and Neon PostgreSQL for smart culinary discovery.',
    tags: ['Next.js', 'Strapi', 'Neon-PostGreSQL', 'GeminiAI', 'Arcjet'],
    live: 'https://quantum-quisine.vercel.app/',
    repo: 'https://github.com/AbhinavY0318/QuantumQuisine',
  },
];

const Projects = () => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-2xl sm:p-10">
    <div className="space-y-8">
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Projects</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-4xl">Builds with impact and polish.</h2>
        <p className="mt-4 text-lg leading-8 text-slate-300">Featured systems, AI products, and developer tools that highlight modern architecture and production-ready UX.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article key={project.title} whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 190 }} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface2/95 p-6 shadow-2xl shadow-cyan-500/10 before:absolute before:inset-0 before:bg-gradient-to-br before:from-cyan-500/10 before:via-transparent before:to-violet-500/5 before:opacity-0 before:transition before:duration-500 hover:before:opacity-100">
            <div className="relative z-10">
              <div className="mb-4 inline-flex rounded-full bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200 ring-1 ring-cyan-400/10">Featured</div>
              <h3 className="text-2xl font-semibold text-slate-50">{project.title}</h3>
              <p className="mt-4 text-slate-300">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300">
                  Live demo <FaExternalLinkAlt className="h-4 w-4" />
                </a>
                <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/40 hover:bg-white/10">
                  GitHub <FaGithub className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </motion.div>
);

export default Projects;
