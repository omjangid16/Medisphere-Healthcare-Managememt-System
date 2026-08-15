/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F4C81',
          light: '#257bb5',
          dark: '#083154',
          hover: '#135c98',
        },
        secondary: {
          DEFAULT: '#4FD1C5',
          light: '#72f3e7',
          dark: '#2c9389',
        },
        accent: {
          DEFAULT: '#7C3AED',
          light: '#a16cff',
          dark: '#5824b2',
        },
        darkBg: '#0b0f19',
        glass: {
          light: 'rgba(255, 255, 255, 0.65)',
          dark: 'rgba(15, 23, 42, 0.65)',
        }
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '28px',
        '4xl': '36px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'float-fast': 'float-fast 4s ease-in-out infinite',
        'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate(0px, 0px) rotate(0deg)' },
          '50%': { transform: 'translate(8px, -15px) rotate(3deg)' },
        },
        'float-fast': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.12)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.12)' },
          '70%': { transform: 'scale(1)' },
        }
      },
      boxShadow: {
        'glass-light': '0 8px 32px 0 rgba(15, 76, 129, 0.08)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'neon-blue': '0 0 15px rgba(15, 76, 129, 0.4)',
        'neon-teal': '0 0 15px rgba(79, 209, 197, 0.5)',
        'neon-purple': '0 0 15px rgba(124, 58, 237, 0.4)',
        'neon-red': '0 0 15px rgba(239, 68, 68, 0.5)',
        'neon-orange': '0 0 15px rgba(245, 158, 11, 0.5)',
        'neumorphic-in': 'inset 2px 2px 5px rgba(0, 0, 0, 0.05), inset -2px -2px 5px rgba(255, 255, 255, 0.8)',
        'neumorphic-out': '4px 4px 10px rgba(0, 0, 0, 0.05), -4px -4px 10px rgba(255, 255, 255, 0.9)',
      }
    },
  },
  plugins: [],
}
