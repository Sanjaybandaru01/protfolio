export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080808',
        panel: '#0D0D0D',
        card: '#111111',
        lime: '#C6FF24',
        cyan: '#19C2D8',
        amber: '#FDB92E',
        line: '#1F1F1F',
        mute: '#8A8A85',
        paper: '#F2F2EE',
      },
      fontFamily: {
        display: ['Archivo', 'Arial Narrow', 'sans-serif'],
        body: ['Instrument Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
