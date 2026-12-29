import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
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
