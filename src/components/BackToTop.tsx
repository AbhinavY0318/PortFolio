import { useEffect, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Scroll back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 right-8 z-40 flex items-center gap-2 rounded-full border border-white/15 bg-surface2/95 px-4 py-3 text-sm text-white shadow-xl transition duration-300 ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'} hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-cyan-400/10`}
    >
      Top
      <FiArrowUpRight className="h-4 w-4" />
    </button>
  );
};

export default BackToTop;
