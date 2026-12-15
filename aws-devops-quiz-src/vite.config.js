import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  base: '/Certifications/aws-devops-quiz/',
  // shared/exam-kit lives outside this folder; make it use this app's React.
  resolve: { dedupe: ['react', 'react-dom', 'lucide-react'] },
  server: { fs: { allow: ['..'] } },
  build: {
    outDir: resolve(__dirname, '../docs/aws-devops-quiz'),
    emptyOutDir: true,
  },
  plugins: [react()],
});
