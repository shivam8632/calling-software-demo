import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './store/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: 'rgb(var(--surface) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        text: 'rgb(var(--text) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        accent2: 'rgb(var(--accent2) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        success: 'rgb(var(--success) / <alpha-value>)',
        danger: 'rgb(var(--danger) / <alpha-value>)'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,.15)',
        glass: '0 12px 40px rgba(0,0,0,.18)'
      },
      backgroundImage: {
        mesh: 'radial-gradient(circle at top left, rgba(99,102,241,.20), transparent 30%), radial-gradient(circle at 80% 20%, rgba(34,197,94,.12), transparent 20%), radial-gradient(circle at 50% 80%, rgba(59,130,246,.10), transparent 25%)'
      }
    }
  },
  plugins: [],
};

export default config;
