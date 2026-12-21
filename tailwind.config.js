/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          base: 'var(--surface-base)',
          pure: 'var(--surface-pure)',
          muted: 'var(--surface-muted)',
          tint: 'var(--surface-tint)',
        },
        wine: {
          DEFAULT: 'var(--wine-primary)',
          dark: 'var(--wine-dark)',
          light: 'var(--wine-light)',
          soft: 'var(--wine-soft)',
        },
        ink: {
          DEFAULT: 'var(--ink-primary)',
          secondary: 'var(--ink-secondary)',
          muted: 'var(--ink-muted)',
        },
        line: {
          DEFAULT: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
          wine: 'var(--border-wine)',
        },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        stone: '0 14px 34px -12px rgba(42, 24, 24, 0.09), 0 4px 12px -4px rgba(42, 24, 24, 0.05)',
        'stone-lg': '0 24px 52px -16px rgba(42, 24, 24, 0.14), 0 8px 20px -6px rgba(42, 24, 24, 0.07)',
        wine: '0 16px 36px -10px rgba(117, 31, 32, 0.28)',
      },
    },
  },
  plugins: [],
};
