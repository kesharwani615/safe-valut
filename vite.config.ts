import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    plugins: [react()],
    server: {
      port: 3000,
    },
    // base: env.VITE_BASENAME || '/', // Use the environment variable or default to "/"
    base: mode === 'production' ? env.VITE_BASENAME : '/',
  };
});
