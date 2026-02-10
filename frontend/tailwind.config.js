/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          450: '#6b7280',
          500: '#374151',
          550: '#1f2937',
          600: '#111827',
          700: '#030712',
          800: '#000000',
          900: '#000000',
        },
        accent: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          450: '#6b7280',
          500: '#4b5563',
          550: '#374151',
          600: '#1f2937',
          700: '#111827',
          800: '#030712',
          900: '#000000',
        },
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
      },
      backgroundImage: {
        'gradient-to-br': 'linear-gradient(to bottom right, var(--tw-gradient-stops))',
        'gradient-to-r': 'linear-gradient(to right, var(--tw-gradient-stops))',
        'gradient-to-t': 'linear-gradient(to top, var(--tw-gradient-stops))',
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(0, 0, 0, 0.3)',
        'glow-accent': '0 0 20px rgba(0, 0, 0, 0.25)',
        'glow-emerald': '0 0 20px rgba(0, 0, 0, 0.3)',
        'glow-rose': '0 0 20px rgba(0, 0, 0, 0.3)',
        'glow-amber': '0 0 20px rgba(0, 0, 0, 0.25)',
        'glow-lg': '0 0 40px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.3)',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 0, 0, 0.2)' },
          '50%': { boxShadow: '0 0 30px rgba(0, 0, 0, 0.3)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        bounce_custom: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulse_glow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        glow: 'glow 2s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite',
        bounce_custom: 'bounce_custom 1s ease-in-out',
        pulse_glow: 'pulse_glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
