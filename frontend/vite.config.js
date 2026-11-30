import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Todo lo que empiece con /api se reenvía al backend (puerto 3001).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
