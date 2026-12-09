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
    },
  },
  plugins: [],
}
