import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#FAFAF9',
        'bg-secondary': '#F5F5F4',
        'bg-tertiary': '#E7E5E4',
        accent: '#DA251D',
        'accent-hover': '#E84238',
        ink: '#0F0E0D',
        'text-muted': '#3C3937',
        'text-dim': '#78716C',
        'gold-accent': '#F0A500',
        'dark-bg': '#1C1817',
        'dark-card': '#363130',
        'dark-border': '#46403F',
      },
      fontFamily: {
        heading: ['var(--font-urbanist)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-sometype)', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
