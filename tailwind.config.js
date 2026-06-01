/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Terminal palette
        term: {
          bg: '#0A0A0B',        // page bg (almost pure black)
          panel: '#101013',     // box bg
          'panel-2': '#16161A', // alt box bg
          line: '#2A2A30',      // box / divider line
          'line-soft': '#1E1E24',
          dim: '#5A5A66',       // dim/comment text
          muted: '#8A8A96',     // secondary text
          text: '#D8D8DE',      // primary text
          bright: '#F5F5F7',    // bright text / headings
        },
        accent: {
          DEFAULT: '#7EE787',   // terminal-green accent
          hover: '#5DD16A',
          soft: '#A6F0AC',
          dim: '#3E7A45',
          ring: 'rgba(126, 231, 135, 0.35)',
        },
        // Light-mode pairs (still terminal feel, but inverted)
        ink: {
          50: '#F4F4F5',
          100: '#E4E4E7',
          200: '#D4D4D8',
          300: '#A1A1AA',
          400: '#71717A',
          500: '#52525B',
          600: '#3F3F46',
          700: '#27272A',
          800: '#18181B',
          900: '#09090B',
          950: '#050507',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        sans: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        display: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
        prose: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-dot':
          'radial-gradient(circle at 1px 1px, rgba(138, 138, 150, 0.16) 1px, transparent 0)',
        'grid-dot-soft':
          'radial-gradient(circle at 1px 1px, rgba(138, 138, 150, 0.08) 1px, transparent 0)',
        'scanline':
          'repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px)',
      },
      backgroundSize: {
        'grid-md': '20px 20px',
        'grid-lg': '32px 32px',
      },
      boxShadow: {
        'term': 'inset 0 0 0 1px rgba(42,42,48,0.9)',
        'term-glow': '0 0 0 1px rgba(126,231,135,0.35), 0 0 24px -4px rgba(126,231,135,0.30)',
        'term-soft': '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 0 0 1px rgba(42,42,48,0.9)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        'caret-blink': {
          '0%, 60%': { opacity: 1 },
          '61%, 100%': { opacity: 0 },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '49.9%': { opacity: 1 },
          '50%': { opacity: 0.96 },
          '50.1%': { opacity: 1 },
        },
        scan: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 100%' },
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        'type-in': {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        caret: 'caret-blink 1.1s steps(1) infinite',
        flicker: 'flicker 4s infinite',
        scan: 'scan 8s linear infinite',
        'fade-in': 'fade-in 0.6s ease-out',
      },
      letterSpacing: {
        wider: '0.05em',
        wide2: '0.08em',
      },
    },
  },
  plugins: [],
};
