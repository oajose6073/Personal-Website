import daisyui from 'daisyui'

// Two custom daisyUI themes, switched with data-theme on <html>.
// Saturated "pop" colours are the same in both themes and always carry ink text,
// so every coloured card, badge and button passes WCAG AA in light and dark.
// Base surfaces, text and outlines change per theme.
const pops = {
  primary: '#FF5B1F', // electric orange
  'primary-content': '#15110E',
  secondary: '#FF2E7E', // hot pink
  'secondary-content': '#15110E',
  accent: '#4A7CFF', // electric blue
  'accent-content': '#15110E',
  info: '#4A7CFF',
  'info-content': '#15110E',
  success: '#3BE0A0',
  'success-content': '#15110E',
  warning: '#FFD23F',
  'warning-content': '#15110E',
  error: '#FF2E7E',
  'error-content': '#15110E',
  '--c-sun': '255 210 63', // sunny yellow
  '--c-mint': '59 224 160', // mint
  '--rounded-box': '1.5rem',
  '--rounded-btn': '999px',
  '--rounded-badge': '999px',
  '--btn-focus-scale': '1',
  '--border-btn': '2px',
}

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sun: 'rgb(var(--c-sun) / <alpha-value>)',
        mint: 'rgb(var(--c-mint) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        // Text that sits on a saturated fill. Same in both themes, on purpose.
        ink: '#15110E',
      },
      fontFamily: {
        display: ['Unbounded', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        hard: '5px 5px 0 0 rgb(var(--c-shadow))',
        'hard-sm': '3px 3px 0 0 rgb(var(--c-shadow))',
        'hard-lg': '8px 8px 0 0 rgb(var(--c-shadow))',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        olaflash: {
          ...pops,
          'color-scheme': 'light',
          neutral: '#15110E',
          'neutral-content': '#FFF7EA',
          'base-100': '#FFF7EA',
          'base-200': '#FCEBD3',
          'base-300': '#F6DDBA',
          'base-content': '#15110E',
          '--c-muted': '77 70 63',
          '--c-line': '21 17 14',
          '--c-shadow': '21 17 14',
          '--blob-o': '1',
        },
      },
      {
        olanight: {
          ...pops,
          'color-scheme': 'dark',
          neutral: '#FFF4E4',
          'neutral-content': '#100C20',
          'base-100': '#100C20',
          'base-200': '#1A1433',
          'base-300': '#261E4A',
          'base-content': '#FFF4E4',
          '--c-muted': '201 192 220',
          '--c-line': '255 244 228',
          '--c-shadow': '255 46 126',
          '--blob-o': '0.4',
        },
      },
    ],
    darkTheme: 'olaflash',
    logs: false,
  },
}
