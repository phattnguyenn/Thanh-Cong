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
        'bg-primary': '#1C1817',
        'bg-secondary': '#363130',
        'bg-tertiary': '#46403F',
        accent: '#FF4A1C',
        'accent-hover': '#FF6433',
        'text-muted': '#CFCACA',
        'text-dim': '#9E9694',
        'gold-accent': '#F0A500',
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
