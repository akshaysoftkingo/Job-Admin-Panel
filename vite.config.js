import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    open: false,
    allowedHosts: ['satin-unsuited-affluent.ngrok-free.dev'],
  },
});
