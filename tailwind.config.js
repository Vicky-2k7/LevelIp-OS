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
        // ── Application surfaces ──
        app: {
          bg:       '#0B0F14',
          sidebar:  '#090D12',
          card:     '#101722',
          elevated: '#141D2A',
          input:    '#0F1620',
        },
        // ── Borders ──
        border: {
          DEFAULT: '#253143',
          subtle:  '#1B2635',
          accent:  '#20C99740',
        },
        // ── Text ──
        content: {
          primary:   '#E6EDF5',
          secondary: '#A0ADBD',
          muted:     '#78869A',
          disabled:  '#4A5568',
        },
        // ── Accents ──
        accent: {
          DEFAULT: '#20C997',
          dim:     '#20C99720',
          hover:   '#1aaa80',
        },
        warn: {
          DEFAULT: '#F4B740',
          dim:     '#F4B74020',
        },
        research: {
          DEFAULT: '#A78BFA',
          dim:     '#A78BFA20',
        },
        // ── Legacy compat ──
        dark: {
          950: '#0a0d14',
          900: '#0f141f',
          850: '#141b2a',
          800: '#1a2336',
          700: '#26334d',
          600: '#394b6d',
        },
        brand: {
          green:   '#20C997',
          amber:   '#F4B740',
          violet:  '#A78BFA',
          blue:    '#60A5FA',
          neutral: '#78869A',
          danger:  '#EF4444',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'monospace'],
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '1.4', letterSpacing: '0.02em' }],
        'xs':  ['11px', { lineHeight: '1.45' }],
        'sm':  ['12px', { lineHeight: '1.5' }],
        'base': ['13px', { lineHeight: '1.55' }],
        'md':  ['14px', { lineHeight: '1.5' }],
        'lg':  ['16px', { lineHeight: '1.45' }],
        'xl':  ['18px', { lineHeight: '1.4' }],
        '2xl': ['20px', { lineHeight: '1.35' }],
        '3xl': ['23px', { lineHeight: '1.3' }],
        '4xl': ['26px', { lineHeight: '1.25' }],
      },
      spacing: {
        '0.5': '2px',
        '1':   '4px',
        '1.5': '6px',
        '2':   '8px',
        '2.5': '10px',
        '3':   '12px',
        '3.5': '14px',
        '4':   '16px',
        '5':   '20px',
        '6':   '24px',
        '7':   '28px',
        '8':   '32px',
      },
      borderRadius: {
        'sm': '6px',
        'DEFAULT': '9px',
        'md': '9px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '20px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)',
        'elevated': '0 4px 12px rgba(0,0,0,0.4)',
        'accent': '0 0 0 1px rgba(32,201,151,0.4)',
      }
    },
  },
  plugins: [],
}
