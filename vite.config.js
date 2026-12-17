import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function localCertApiPlugin() {
  return {
    name: 'local-cert-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url || '').split('?')[0];
        if (pathname !== '/api/certificate-auth' && pathname !== '/api/certificate-verify') {
          return next();
        }
        try {
          const mod = await import(`./api/${pathname.replace('/api/', '')}.js`);
          const expressLikeRes = {
            status(code) {
              res.statusCode = code;
              return this;
            },
            setHeader(k, v) {
              res.setHeader(k, v);
              return this;
            },
            json(payload) {
              res.end(JSON.stringify(payload));
              return this;
            }
          };
          await mod.default(req, expressLikeRes);
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: err?.message || 'Local API error' }));
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), localCertApiPlugin()],
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          framer: ['framer-motion'],
          lucide: ['lucide-react']
        }
      }
    },
    chunkSizeWarningLimit: 600
  }
});
