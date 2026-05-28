/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cred: {
          dark: '#0a0a0a',
          pure: '#000000',
          card: '#111111',
          green: '#00e676',
          blue: '#3b82f6',
          pink: '#ff4081',
          cream: '#f8f8f8',
          border: '#1f1f1f',
          accent: '#c0c0c0',
        }
      },
      boxShadow: {
        'neopop-white': '4px 4px 0px 0px #ffffff',
        'neopop-green': '4px 4px 0px 0px #00e676',
        'neopop-dark': '4px 4px 0px 0px #1f1f1f',
        'neopop-black': '4px 4px 0px 0px #000000',
        'neopop-white-lg': '8px 8px 0px 0px #ffffff',
        'neopop-green-lg': '8px 8px 0px 0px #00e676',
        'neopop-black-lg': '8px 8px 0px 0px #000000',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scroll-down': 'scrollDown 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scrollDown: {
          '0%': { transform: 'translateY(0px)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(16px)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}

