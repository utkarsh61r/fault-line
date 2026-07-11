/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#12141C',
        'ink-raised': '#181B25',
        paper: '#F3F1EC',
        'paper-dim': '#A8ACBA',
        hairline: '#2A2E3A',
        amber: '#F2A93B',
        'amber-dim': '#6B5326',
        teal: '#4FBF9F',
        'teal-dim': '#244F44',
        'paper-bg': '#F3F1EC',
        'paper-ink': '#1B1D24',
        'paper-line': '#DCD8CE',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      maxWidth: {
        content: '1160px',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
};
