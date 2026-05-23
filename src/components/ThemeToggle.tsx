import type { Dispatch, SetStateAction } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  setTheme: Dispatch<SetStateAction<'dark' | 'light'>>;
}

const ThemeToggle = ({ theme, setTheme }: ThemeToggleProps) => {
  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-surface/90 text-slate-100 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
    >
      {theme === 'dark' ? <FaSun className="h-5 w-5" /> : <FaMoon className="h-5 w-5" />}
    </button>
  );
};

export default ThemeToggle;
