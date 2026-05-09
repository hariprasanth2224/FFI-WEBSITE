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
        primary: {
          navy: '#1A2E5A',
          DEFAULT: '#1A2E5A',
        },
        accent: {
          gold: '#C9A84C',
          DEFAULT: '#C9A84C',
        },
        background: {
          light: '#F5F7FA',
          DEFAULT: '#F5F7FA',
        },
        body: {
          text: '#4A4A4A',
          dark: '#1A1A1A',
        },
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        opensans: ['Open Sans', 'sans-serif'],
      },
      fontSize: {
        'hero': ['48px', { lineHeight: '1.2', fontWeight: '800' }],
        'h1': ['36px', { lineHeight: '1.3', fontWeight: '700' }],
        'h2': ['28px', { lineHeight: '1.3', fontWeight: '600' }],
        'h3': ['22px', { lineHeight: '1.4', fontWeight: '600' }],
        'body': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'caption': ['13px', { lineHeight: '1.5', fontWeight: '400' }],
      },
      spacing: {
        'section': '80px',
        'section-sm': '48px',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 8px 16px rgba(0, 0, 0, 0.15)',
      },
      borderRadius: {
        'base': '6px',
      },
    },
  },
  plugins: [],
}

export default config
