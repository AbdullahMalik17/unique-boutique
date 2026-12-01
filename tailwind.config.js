/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Luxury atelier tonal surface & WCAG 2.2 AA contrast-verified tokens
        'alabaster': '#FAFAF9',
        'charcoal-obsidian': '#1C1917',
        'gold-imperial': '#D4AF37',     // 8.32:1 on #1C1917 (use on dark surfaces & solid fills)
        'gold-editorial': '#8A6914',    // 4.95:1 on #FAFAF9, 5.18:1 on #FFFFFF (WCAG AA text on light)
        'gold-light': '#F3E5AB',        // 13.83:1 on #1C1917
        'border-champagne': '#E2D9C8',
        'muted-editorial': '#6B6660',   // 5.35:1 on #FAFAF9 (WCAG AA secondary copy on light)
        'sand-muted': '#B8AFA2',        // 8.20:1 on #1C1917 (WCAG AA secondary copy on dark)

        // Legacy & complementary tokens
        'ivory': '#FAF8F5',
        'cream': '#F4EFEA',
        'stone': '#EAE3D9',
        'charcoal': '#1E1E1E',
        'deep-charcoal': '#121212',
        'gold': '#D4AF37',
        'champagne': '#C5A059',
        'silver': '#D0D0D0',
        'muted-gray': '#6B6660',
      },
      fontFamily: {
        'serif': ['var(--font-serif)', 'Georgia', 'serif'],
        'editorial': ['var(--font-serif)', 'Georgia', 'serif'],
        'cormorant': ['var(--font-serif)', 'Georgia', 'serif'],
        'sans': ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        'montserrat': ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      aspectRatio: {
        'fashion': '3 / 4',
        'editorial': '4 / 5',
      },
      boxShadow: {
        'luxury': '0 12px 32px -12px rgba(28, 25, 23, 0.08)',
        'luxury-lg': '0 24px 48px -16px rgba(28, 25, 23, 0.14)',
        'gold-subtle': '0 8px 24px -8px rgba(28, 25, 23, 0.18)',
      },
      transitionTimingFunction: {
        'atelier': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'drawer': 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      animation: {
        'shimmer': 'shimmer 2.8s infinite linear',
        'pulse-subtle': 'pulseSubtle 3.2s infinite ease-in-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.72' },
        },
      },
    },
  },
  plugins: [],
};
