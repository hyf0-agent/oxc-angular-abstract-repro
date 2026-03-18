import { defineConfig } from 'vite';
import angular from '@oxc-angular/vite';

export default defineConfig({
  plugins: [angular()],
  build: {
    minify: false,
    rollupOptions: {
      input: 'src/main.ts',
    },
  },
});
