import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import emailjs from 'emailjs-com';
import { FaEnvelope, FaPhoneAlt, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!status) return;

    const timeout = window.setTimeout(() => {
      setStatus('');
    }, 4500);

    const handleScroll = () => {
      setStatus('');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [status]);

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;
    setLoading(true);
    setStatus('');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
        setStatus('Message sent successfully!');
        formRef.current.reset();
      } catch (error) {
        setStatus('Message failed to send. Please try again later.');
      }
    } else {
      setStatus('Configure EmailJS keys in .env to enable email sending.');
    }

    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-2xl sm:p-10">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Contact</p>
          <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">Let&apos;s build something exceptional.</h2>
          <p className="max-w-xl text-lg leading-8 text-slate-300">
            Reach out for collaborations, full stack opportunities, AI projects, or system design consulting. I&apos;m available for remote and hybrid engineering roles.
          </p>
          <div className="space-y-4 rounded-[2rem] border border-white/10 bg-surface2/95 p-6 shadow-xl shadow-cyan-500/10">
            <div className="flex items-center gap-3 text-slate-100">
              <FaEnvelope className="h-5 w-5 text-cyan-300" />
              <span>abhinavysns03@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-slate-100">
              <FaPhoneAlt className="h-5 w-5 text-cyan-300" />
              <span>+91 9392114033</span>
            </div>
            <div className="flex items-center gap-3 text-slate-100">
              <FaLinkedin className="h-5 w-5 text-cyan-300" />
              <a href="https://linkedin.com/in/siva-naga-sai-abhinav-yellapragada-378769292" target="_blank" rel="noreferrer" className="text-cyan-200 hover:text-cyan-100">
                linkedin.com/in/siva-naga-sai-abhinav-yellapragada-378769292
              </a>
            </div>
          </div>
        </div>
        <form ref={formRef} onSubmit={sendEmail} className="space-y-5 rounded-[2rem] border border-white/10 bg-surface2/95 p-6 shadow-xl shadow-cyan-500/10">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Name</span>
              <input type="text" name="user_name" required className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10" />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Email</span>
              <input type="email" name="user_email" required className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10" />
            </label>
          </div>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Message</span>
            <textarea name="message" rows={5} required className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10" />
          </label>
          <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70">
            {loading ? 'Sending…' : 'Send message'}
          </button>
          {status && <p className="text-sm text-cyan-200">{status}</p>}
        </form>
      </div>
    </motion.div>
  );
};

export default Contact;
