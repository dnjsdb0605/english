import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  // GitHub Pages(dnjsdb0605.github.io/english/)에서 열리도록 상대 경로로 빌드해요.
  base: './',
  plugins: [react()],
  server: {
    // AI Studio가 고치는 동안 화면이 깜빡이지 않게 해요. 바꾸지 않아요.
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
