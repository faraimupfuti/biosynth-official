/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        mist: '#F6FAF2',
        ink: '#10231A',
        slate: '#4B5D54',
        lime: {
          DEFAULT: '#C6F135',
          deep: '#8FCB1F',
          soft: '#EFFAD1',
        },
        forest: '#153826',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(16,35,26,0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
}
