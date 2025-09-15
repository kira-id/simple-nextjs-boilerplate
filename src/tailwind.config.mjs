/**
 * Tailwind CSS v4 configuration (ESM)
 * Minimal setup: extend a few theme tokens and register tailwindcss-animate.
 */
import animate from 'tailwindcss-animate';

const config = {
  theme: {
    extend: {
      container: {
        center: true,
        padding: '2rem',
        screens: { '2xl': '1400px' },
      },
      borderRadius: {
        lg: '0.5rem',
        md: 'calc(0.5rem - 2px)',
        sm: 'calc(0.5rem - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [animate],
};

export default config;

