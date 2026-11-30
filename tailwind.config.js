/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        sans: ['Jost', 'Inter', 'sans-serif'],
        body: ['Jost', 'Inter', 'sans-serif'],
        jost: ['Jost', 'sans-serif'],
        manrope: ['Manrope', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#2563EB',
          'blue-hover': '#1D4ED8',
          purple: '#7C3AED',
          'purple-hover': '#6D28D9',
          lavender: '#F8F7FF',
          'light-blue': '#F0F6FF',
          white: '#FFFFFF',
        },
        surface: {
          primary: '#FFFFFF',
          secondary: '#F8F7FF',
          accent: '#F0F6FF',
        },
        content: {
          primary: '#0F172A',
          secondary: '#64748B',
          muted: '#94A3B8',
        },
        line: {
          subtle: '#E2E8F0',
          light: '#EEF2F6',
          glass: 'rgba(255, 255, 255, 0.6)',
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
        'gradient-brand-hover': 'linear-gradient(135deg, #1D4ED8 0%, #6D28D9 100%)',
        'gradient-subtle': 'linear-gradient(135deg, rgba(37, 99, 235, 0.06) 0%, rgba(124, 58, 237, 0.06) 100%)',
        'gradient-glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.45) 100%)',
        'gradient-glow': 'radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.12) 0%, rgba(37, 99, 235, 0.06) 50%, transparent 70%)',
      },
      boxShadow: {
        'subtle': '0 4px 20px -2px rgba(15, 23, 42, 0.05)',
        'card': '0 10px 30px -4px rgba(15, 23, 42, 0.07), 0 4px 12px -2px rgba(15, 23, 42, 0.02)',
        'card-hover': '0 20px 40px -6px rgba(15, 23, 42, 0.1), 0 8px 16px -4px rgba(15, 23, 42, 0.03)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glow': '0 10px 25px -5px rgba(37, 99, 235, 0.25), 0 8px 10px -6px rgba(124, 58, 237, 0.2)',
        'glow-hover': '0 14px 30px -4px rgba(37, 99, 235, 0.35), 0 10px 14px -5px rgba(124, 58, 237, 0.3)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      backdropBlur: {
        'glass': '16px',
        'glass-sm': '8px',
        'glass-lg': '24px',
      },
    },
  },
  plugins: [],
}
