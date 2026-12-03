import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/free-fitness-resources/indian-weight-loss-diet-plan/',
  publicDir: false,
  build: {
    outDir: '../free-fitness-resources/indian-weight-loss-diet-plan',
    emptyOutDir: true,
    assetsDir: 'assets',
    sourcemap: false,
    cssCodeSplit: false,
  },
  ssr: {
    noExternal: ['lucide-react', 'motion', 'gsap', '@gsap/react'],
  },
});
