/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#101010',
        ink: '#0A0A0A',
        paper: '#F5F3EF',
        lime: '#C6FF3D',
        graphite: '#292929',
        silver: '#A8A8A8',
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', 'Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.055em',
        editorial: '-0.035em',
        label: '0.16em',
      },
      /*
       * The type ramp uses these exact steps for text opacity. Tailwind only
       * generates a colour opacity modifier for values present in this scale,
       * so any step missing here is silently dropped and the text falls back to
       * full brightness.
       */
      opacity: {
        12: '0.12',
        52: '0.52',
        55: '0.55',
        58: '0.58',
        62: '0.62',
        64: '0.64',
        65: '0.65',
        68: '0.68',
        72: '0.72',
        74: '0.74',
        78: '0.78',
        82: '0.82',
        88: '0.88',
        92: '0.92',
      },
    },
  },
  plugins: [],
}
