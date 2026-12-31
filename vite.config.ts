import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import type { IncomingMessage, ServerResponse } from 'node:http';

async function execute(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
    if (body.length > 100_000) req.destroy();
  });
  req.on('end', async () => {
    try {
      const { code } = JSON.parse(body);
      if (typeof code !== 'string' || code.length > 50_000) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Kode tidak valid atau terlalu besar.' }));
        return;
      }
      const response = await fetch('https://go.dev/_/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ version: '2', body: code, withVCS: 'true' }),
        signal: AbortSignal.timeout(20_000),
      });
      if (!response.ok) throw new Error(`Playground returned ${response.status}`);
      const result = await response.json();
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(result));
    } catch (error) {
      res.statusCode = 502;
      res.end(JSON.stringify({ error: error instanceof Error ? error.message : 'Go Playground tidak dapat dihubungi.' }));
    }
  });
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'go-playground-proxy',
      configureServer(server) {
        server.middlewares.use('/api/execute', execute);
      },
      configurePreviewServer(server) {
        server.middlewares.use('/api/execute', execute);
      },
    },
  ],
  server: { port: 5173 },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          editor: ['@uiw/react-codemirror', '@codemirror/lang-go'],
        },
      },
    },
  },
});
