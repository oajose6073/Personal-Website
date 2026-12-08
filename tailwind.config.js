import daisyui from 'daisyui'

// v3 editorial tokens: warm cream, ink and one orange accent.
// Every colour is a CSS variable set per daisyUI theme (data-theme on <html>), so the
// whole site switches between olaflash (light, default) and olanight (dark).
// Two handoff values were darkened a touch to pass WCAG AA on cream:
// muted-3 #7A7266 -> #736B60 and accent-text #C8410F -> #BF3E0E.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

// Values are "R G B" triplets so Tailwind opacity modifiers work.
const light = {
  '--paper': '245 242 236', // #F5F2EC page
  '--surface': '255 255 255', // cards
  '--fg': '23 20 15', // #17140F text
  '--muted': '74 68 59', // #4A443B body copy
  '--muted-2': '94 87 76', // #5E574C
  '--muted-3': '115 107 96', // #736B60 captions, mono labels
  '--line': '226 220 209', // #E2DCD1 hairlines
  '--line-strong': '207 199 185', // #CFC7B9 outline buttons, chip borders
  '--accent-text': '191 62 14', // #BF3E0E eyebrows, link hover on cream
  '--accent-serif': '224 83 26', // #E0531A italic heading accents
  // Ink panels (Process, Words card, dark bento and credential cards)
  '--panel': '23 20 15', // #17140F
  '--panel-line': '46 41 34', // #2E2922
  '--panel-raised': '36 32 26', // #24201A
  '--panel-hover': '30 26 20', // #1E1A14
  '--panel-frame': '58 53 45', // #3A352D
  '--panel-muted': '189 181 167', // #BDB5A7
  '--panel-mono': '163 155 141', // #A39B8D
  '--device': '23 20 15', // laptop and phone frames
}

// Night: same identity, warm near-black page, panels lifted off it with hairlines.
const dark = {
  '--paper': '18 16 13', // #12100D
  '--surface': '27 24 20', // #1B1814
  '--fg': '245 242 236',
  '--muted': '201 193 179', // #C9C1B3
  '--muted-2': '179 171 157', // #B3AB9D
  '--muted-3': '154 146 132', // #9A9284
  '--line': '46 41 34', // #2E2922
  '--line-strong': '74 68 59', // #4A443B
  '--accent-text': '240 90 30', // #F05A1E
  '--accent-serif': '242 106 48', // #F26A30
  '--panel': '30 26 20', // #1E1A14
  '--panel-line': '58 53 45',
  '--panel-raised': '42 37 30', // #2A251E
  '--panel-hover': '36 32 26',
  '--panel-frame': '68 62 53', // #443E35
  '--panel-muted': '189 181 167',
  '--panel-mono': '163 155 141',
  '--device': '42 37 30', // #2A251E, so the frames read against the dark page
}

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: v('paper'),
        surface: v('surface'),
        fg: v('fg'),
        muted: v('muted'),
        'muted-2': v('muted-2'),
        'muted-3': v('muted-3'),
        line: v('line'),
        'line-strong': v('line-strong'),
        'accent-text': v('accent-text'),
        'accent-serif': v('accent-serif'),
        panel: v('panel'),
        'panel-line': v('panel-line'),
        'panel-raised': v('panel-raised'),
        'panel-hover': v('panel-hover'),
        'panel-frame': v('panel-frame'),
        'panel-muted': v('panel-muted'),
        'panel-mono': v('panel-mono'),
        device: v('device'),
        // Fixed in both themes: the orange and the text that sits on it / on panels.
        accent: '#F05A1E',
        ink: '#17140F',
        cream: '#F5F2EC',
        ok: { DEFAULT: '#2FA36B', bg: '#D7F2E3', fg: '#145C38' },
        pending: { bg: '#FBEBC8', fg: '#7A4B00' },
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { site: '1280px' },
      transitionTimingFunction: {
        out: 'cubic-bezier(.16,1,.3,1)',
        spring: 'cubic-bezier(.34,1.56,.64,1)',
      },
      boxShadow: {
        laptop: '0 50px 90px -40px rgba(23,20,15,.55)',
        phone: '0 30px 60px -24px rgba(23,20,15,.6)',
        chip: '0 20px 40px -24px rgba(23,20,15,.35)',
        mock: '0 40px 80px -30px rgba(0,0,0,.7)',
      },
      keyframes: {
        pulse_ring: {
          '0%': { boxShadow: '0 0 0 0 rgba(47,163,107,.55)' },
          '100%': { boxShadow: '0 0 0 10px rgba(47,163,107,0)' },
        },
        orbit: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        'pulse-ring': 'pulse_ring 1.8s infinite',
        orbit: 'orbit 40s linear infinite',
        'orbit-rev': 'orbit 40s linear infinite reverse',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        olaflash: {
          'color-scheme': 'light',
          primary: '#F05A1E',
          'primary-content': '#17140F',
          secondary: '#17140F',
          'secondary-content': '#F5F2EC',
          accent: '#F05A1E',
          'accent-content': '#17140F',
          neutral: '#17140F',
          'neutral-content': '#F5F2EC',
          'base-100': '#F5F2EC',
          'base-200': '#FFFFFF',
          'base-300': '#E2DCD1',
          'base-content': '#17140F',
          ...light,
        },
      },
      {
        olanight: {
          'color-scheme': 'dark',
          primary: '#F05A1E',
          'primary-content': '#17140F',
          secondary: '#F5F2EC',
          'secondary-content': '#12100D',
          accent: '#F05A1E',
          'accent-content': '#17140F',
          neutral: '#F5F2EC',
          'neutral-content': '#12100D',
          'base-100': '#12100D',
          'base-200': '#1B1814',
          'base-300': '#2E2922',
          'base-content': '#F5F2EC',
          ...dark,
        },
      },
    ],
    darkTheme: 'olaflash',
    logs: false,
  },
}
