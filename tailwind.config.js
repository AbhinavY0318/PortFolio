export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 40px rgba(125, 221, 255, 0.15)',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top, rgba(56, 189, 248, 0.22), transparent 35%), radial-gradient(circle at 20% 30%, rgba(139, 92, 246, 0.18), transparent 30%), linear-gradient(180deg, #020617 0%, #050913 100%)'
      },
      colors: {
        surface: '#0b1220',
        surface2: '#111827',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
