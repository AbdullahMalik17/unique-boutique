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
        // ui-ux-pro-max luxury fashion design system tokens
        'alabaster': '#FAFAF9',
        'charcoal-obsidian': '#1C1917',
        'gold-imperial': '#D4AF37',
        'gold-editorial': '#8A6914',
        'gold-light': '#F3E5AB',
        'border-champagne': '#E2D9C8',
        'muted-on-light': '#6B6660',
        'muted-on-dark': '#B8AFA2',

        // Legacy & complementary tokens
        'ivory': '#FAF8F5',
        'cream': '#F4EFEA',
        'stone': '#EAE3D9',
        'charcoal': '#1E1E1E',
        'deep-charcoal': '#121212',
        'gold': '#D4AF37',
        'champagne': '#C5A059',
        'silver': '#D0D0D0',
        'muted-gray': '#78746E',
      },
      fontFamily: {
        'serif': ['var(--font-cormorant)', 'Georgia', 'serif'],
        'editorial': ['var(--font-cormorant)', 'Georgia', 'serif'],
        'sans': ['var(--font-jost)', 'system-ui', '-apple-system', 'sans-serif'],
        'cormorant': ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
      aspectRatio: {
        'fashion': '3 / 4',
        'editorial': '4 / 5',
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(0, 0, 0, 0.08)',
        'luxury-lg': '0 20px 40px -15px rgba(0, 0, 0, 0.12)',
        'gold-subtle': '0 0 25px rgba(212, 175, 55, 0.18)',
        'gold-glow': '0 0 35px rgba(212, 175, 55, 0.3)',
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite linear',
        'pulse-subtle': 'pulseSubtle 3s infinite ease-in-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.75' },
        },
      },
    },
  },
  plugins: [],
}
