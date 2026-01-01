import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './app/components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-playfair)', 'ui-serif', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'ui-serif', 'Georgia', 'serif'],
        ui: ['var(--font-poppins)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ivory: '#FBF8F4',
        charcoal: '#1F1F22',
        blush: '#E7B9C6',
        lavender: '#BDB5E8',
        gold: '#C8A66A',
      },
      boxShadow: {
        soft: '0 24px 70px rgba(20, 20, 24, 0.12)',
      },
      borderRadius: {
        xl2: '1.5rem',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        shimmer: 'shimmer 10s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
} satisfies Config;
