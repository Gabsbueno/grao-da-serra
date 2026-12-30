/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Os testes usam sempre o mock, mesmo com .env.local em sandbox
  test: { environment: 'jsdom', env: { VITE_GATEWAY_MODE: 'mock' } },
  server: {
    // Só no desenvolvimento: a API da gateway não envia cabeçalhos CORS
    proxy: {
      '/jsf': {
        target: 'https://www.juntosefaz.com.br',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/jsf/, '/gateway/api/v1'),
      },
    },
  },
});
