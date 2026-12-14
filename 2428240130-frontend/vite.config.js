import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // loadEnv membaca file .env (prefix '' = semua variabel, hanya dipakai di config ini)
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    resolve: {
      // import '@/api/axios' sama dengan import dari src/api/axios
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
      // Harus 5173 karena backend memakai CORS_ORIGIN=http://localhost:5173
      port: Number(env.VITE_PORT) || 5173,
      strictPort: true,
    },
  };
});
