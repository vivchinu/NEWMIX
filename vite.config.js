import { defineConfig } from 'vite';
import basicSsl from '@vitejs/plugin-basic-ssl';

const useSsl = process.env.VITE_DISABLE_SSL !== '1';

export default defineConfig({
  base: './',
  plugins: useSsl ? [basicSsl()] : [],
  server: {
    host: true,
    port: 5173,
    https: useSsl,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    target: 'es2022',
  },
});
