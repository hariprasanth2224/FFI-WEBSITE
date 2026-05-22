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
        /* Stripe/Linear dark analytics — matches Why FFI reference */
        ffi: {
          bg: '#050816',
          surface: '#0d1117',
          elevated: '#161b22',
          border: '#1e2a3a',
          purple: '#c084fc',
          'purple-deep': '#7c3aed',
          indigo: '#312e81',
          violet: '#4c1d95',
          cyan: '#38bdf8',
          muted: '#9ca3af',
          label: '#6b7280',
          body: '#cbd5e1',
          success: '#4ade80',
          danger: '#fb7185',
          white: '#ffffff',
        },
        primary: {
          navy: '#050816',
          DEFAULT: '#c084fc',
        },
        accent: {
          gold: '#c084fc',
          cyan: '#38bdf8',
          DEFAULT: '#c084fc',
        },
        background: {
          light: '#0d1117',
          DEFAULT: '#050816',
        },
        body: {
          text: '#9ca3af',
          dark: '#ffffff',
        },
        ffiNavy: '#050816',
        ffiGold: '#c084fc',
        ffiGray: '#0d1117',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        opensans: ['Open Sans', 'sans-serif'],
        inter: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'analytics-mesh':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(76, 29, 149, 0.35), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(56, 189, 248, 0.12), transparent), radial-gradient(ellipse 50% 30% at 0% 80%, rgba(49, 46, 129, 0.25), transparent)',
        'ffi-glow':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124, 58, 237, 0.28), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(56, 189, 248, 0.1), transparent), radial-gradient(ellipse 50% 30% at 0% 50%, rgba(49, 46, 129, 0.2), transparent)',
        'ffi-gradient-text': 'linear-gradient(90deg, #c084fc 0%, #38bdf8 100%)',
        'ffi-btn': 'linear-gradient(90deg, #7c3aed 0%, #4f46e5 50%, #6366f1 100%)',
      },
      fontSize: {
        hero: ['48px', { lineHeight: '1.2', fontWeight: '800' }],
        h1: ['36px', { lineHeight: '1.3', fontWeight: '700' }],
        h2: ['28px', { lineHeight: '1.3', fontWeight: '600' }],
        h3: ['22px', { lineHeight: '1.4', fontWeight: '600' }],
        body: ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        caption: ['13px', { lineHeight: '1.5', fontWeight: '400' }],
      },
      spacing: {
        section: '80px',
        'section-sm': '48px',
      },
      boxShadow: {
        card: '0 8px 32px rgba(0, 0, 0, 0.45)',
        'card-hover': '0 12px 40px rgba(124, 58, 237, 0.22)',
        soft: '0 4px 24px rgba(0, 0, 0, 0.4)',
        glow: '0 0 32px rgba(192, 132, 252, 0.35)',
        'glow-cyan': '0 0 28px rgba(56, 189, 248, 0.3)',
      },
      borderRadius: {
        base: '6px',
      },
    },
  },
  plugins: [],
}

export default config
