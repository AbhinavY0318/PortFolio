import { motion } from 'framer-motion';

const journey = [
{ year: '2023', title: 'IIIT Sri City', detail: 'Started Pursuing B.Tech CSE, focused on foundational programming skills and solved early coding challenges.' },
 { year: '2024', title: 'Coding Contests', detail: 'Explored algorithms, competitive programming, full stack systems, ML, DL and AI development.' },
{ year: '2025', title: 'Project Journey', detail: 'Started to explore system design basics and work on AI tools, ecommerce systems, and microservice platforms.' },
  { year: '2026', title: 'Hackathons & Coding', detail: 'Led my team to Top 3 in Ideaverse Hackathon and took part in contests of various coding platforms.' },
];

const Timeline = () => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-2xl sm:p-10">
    <div className="space-y-8">
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Journey</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-4xl">Experience and growth timeline.</h2>
        <p className="mt-4 text-lg leading-8 text-slate-300">A vertical timeline of milestones that shaped my trajectory in technology and product development.</p>
      </div>
      <div className="relative border-l border-white/10 pl-8">
        {journey.map((stage, index) => (
          <div key={stage.year} className="mb-10 relative">
            <div className="absolute -left-5 top-1 h-10 w-10 rounded-full border border-cyan-400/60 bg-surface2/95 shadow-glow" />
            <div className="space-y-2 rounded-3xl border border-white/10 bg-surface2/90 p-6 shadow-xl shadow-cyan-500/10">
              <div className="flex items-center justify-between gap-4 text-sm text-cyan-300/90">
                <span>{stage.year}</span>
               
              </div>
              <h3 className="text-2xl font-semibold text-slate-50">{stage.title}</h3>
              <p className="text-slate-300">{stage.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

export default Timeline;
