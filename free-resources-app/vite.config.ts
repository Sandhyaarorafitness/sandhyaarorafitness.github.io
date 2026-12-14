import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const TARGETS = {
  diet: {
    base: '/free-fitness-resources/indian-weight-loss-diet-plan/',
    outDir: '../free-fitness-resources/indian-weight-loss-diet-plan',
    input: 'index.html',
    emptyOutDir: true,
  },
  strength: {
    base: '/resources/free-strength-training-plan-indian-women/',
    outDir: '../resources/free-strength-training-plan-indian-women',
    input: 'strength.html',
    emptyOutDir: true,
  },
  hub: {
    base: '/resources/',
    outDir: '../resources',
    input: 'resources.html',
    emptyOutDir: false,
  },
} as const;

type BuildTarget = keyof typeof TARGETS;
const targetName = (process.env.BUILD_TARGET as BuildTarget) || 'diet';
const active = TARGETS[targetName] ?? TARGETS.diet;

export default defineConfig({
  plugins: [react()],
  base: active.base,
  publicDir: false,
  build: {
    outDir: active.outDir,
    emptyOutDir: active.emptyOutDir,
    assetsDir: 'assets',
    sourcemap: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: active.input,
    },
  },
  ssr: {
    noExternal: ['lucide-react', 'motion', 'gsap', '@gsap/react'],
  },
});
