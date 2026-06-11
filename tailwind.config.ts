import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Raleway',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        canvas: '#EEF1F4',
        ink: {
          DEFAULT: '#1E1E1E',
          muted: '#475569',
          subtle: '#5b6172',
          faint: '#75787A',
        },
        brand: {
          50: '#E6F8FB',
          100: '#CDEFF7',
          200: '#9EE0EF',
          400: '#00AAD4',
          500: '#0094BB',
          700: '#007799',
          900: '#002688',
        },
        surface: {
          card: '#ffffff',
          subtle: '#f8fafc',
          muted: '#f1f5f9',
          border: '#e2e8f0',
        },
        accent: {
          mint: '#d1fae5',
          mintSoft: '#eaffeb',
          peach: '#ffedd5',
          lavender: '#f3e8ff',
          sage: '#516355',
          slateBlue: '#415d7e',
          slateInk: '#334155',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 1px 3px rgba(15, 23, 42, 0.06)',
        cardHover: '0 4px 12px rgba(15, 23, 42, 0.08)',
      },
      borderRadius: {
        card: '16px',
        pill: '999px',
      },
    },
  },
}
