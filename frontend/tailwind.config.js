/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Theme is driven by a `.dark` / `.light` class on <html> (set by the inline
  // boot script in index.html), defaulting to dark and honoring system + a
  // saved preference. Neutrals + accent are CSS-variable-backed so the whole
  // app re-themes from index.css without per-class `dark:` variants.
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // "Field cartography" palette — flat, high-contrast instrument surfaces.
        // Token NAMES are preserved from the previous theme so every existing
        // bg-*/text-*/border-* class re-skins from the variables in index.css.
        // Channels are space-separated RGB so Tailwind's <alpha-value> works
        // (e.g. border-ink/10, bg-water/20).
        paper: 'rgb(var(--paper) / <alpha-value>)', // page + recessed canvas
        surface: 'rgb(var(--surface) / <alpha-value>)', // raised card fill
        'surface-2': 'rgb(var(--surface-2) / <alpha-value>)', // deeper recess
        line: 'rgb(var(--line) / <alpha-value>)', // hairline structure
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          soft: 'rgb(var(--ink-soft) / <alpha-value>)',
          faint: 'rgb(var(--ink-faint) / <alpha-value>)',
        },
        // Primary accent — kept under the `water` name. Flat cobalt, used
        // semantically (selection, focus, primary action), never as a glow.
        water: {
          DEFAULT: 'rgb(var(--water) / <alpha-value>)',
          deep: 'rgb(var(--water-deep) / <alpha-value>)', // hover / emphasis
          wash: 'rgb(var(--water-wash) / <alpha-value>)', // tinted surface
        },
        // Secondary / data accent — cyan nod to the product's water identity.
        cyan: {
          DEFAULT: 'rgb(var(--cyan) / <alpha-value>)',
          deep: 'rgb(var(--cyan-deep) / <alpha-value>)',
          wash: 'rgb(var(--cyan-wash) / <alpha-value>)',
        },
        // Risk bands are a fixed public data contract (matches backend
        // thresholds 25/50/75 in backend/core/scoring.py). Identical in both
        // themes — do NOT restyle or theme these.
        risk: {
          low: '#4CAF50',
          medium: '#FFC107',
          high: '#FF5722',
          critical: '#B71C1C',
        },
      },
      fontFamily: {
        // Real pairing: a technical grotesk for display (self-hosted, falls back
        // to the system sans if the file is unavailable), a neutral system sans
        // for body, and a true mono for numbers, coordinates, and labels.
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', '"Segoe UI"', 'Roboto', 'sans-serif'],
        body: ['system-ui', '-apple-system', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: {
        // Flat instrument elevation: a single tight contact shadow in light
        // mode; in dark mode elevation reads from the surface step + hairline,
        // so these stay near-invisible by design.
        card: '0 1px 2px rgb(var(--shadow) / 0.10)',
        sheet: '0 -8px 30px rgb(var(--shadow) / 0.28)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'dot-bounce': {
          '0%, 80%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
          '40%': { transform: 'translateY(-4px)', opacity: '1' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(16px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        // Soft opacity pulse for a "live" status dot — no glow ring.
        'live-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        // Scanning sweep for loading surfaces.
        scan: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
        'grow-x': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s linear infinite',
        'fade-up': 'fade-up 380ms cubic-bezier(0.16,1,0.3,1) both',
        'dot-bounce': 'dot-bounce 1.1s ease-in-out infinite',
        'slide-in-right': 'slide-in-right 260ms cubic-bezier(0.16,1,0.3,1) both',
        'live-pulse': 'live-pulse 2.2s ease-in-out infinite',
        scan: 'scan 1.8s cubic-bezier(0.45,0,0.55,1) infinite',
        'grow-x': 'grow-x 700ms cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [],
};
