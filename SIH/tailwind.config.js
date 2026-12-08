/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070b19',
          900: '#0c152e',
          850: '#111d3e',
          800: '#16254f',
          700: '#233875',
          600: '#324fa1',
          500: '#466cd1',
          100: '#e5ecfb',
          50: '#f2f6fd',
        },
        slate: {
          850: '#172033',
        },
        cyan: {
          500: '#06b6d4',
          400: '#22d3ee',
        },
        teal: {
          500: '#14b8a6',
        },
        ruby: {
          500: '#e11d48',
          600: '#be123c',
          50: '#fff1f2',
          100: '#ffe4e6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'elevated': '0 4px 20px -2px rgba(12, 21, 46, 0.08)',
        'card': '0 2px 8px 0 rgba(12, 21, 46, 0.04), 0 0 1px 1px rgba(12, 21, 46, 0.04)',
        'glow-cyan': '0 0 15px -3px rgba(6, 182, 212, 0.3)',
        'glow-red': '0 0 15px -3px rgba(225, 29, 72, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
      }
    },
  },
  plugins: [],
}
