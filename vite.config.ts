/// <reference types="vitest" />
/// <reference types="vite/client" />

import react from '@vitejs/plugin-react';
import { Plugin, defineConfig, loadEnv } from 'vite';
import viteTsconfigPaths from 'vite-tsconfig-paths';

// Serves the Vercel function api/personalize.ts in `yarn dev`, so the AI
// works locally without the Vercel CLI. Server-only env vars (no VITE_
// prefix, e.g. GEMINI_API_KEY) are loaded here and never reach the bundle.
const devApi = (): Plugin => ({
  name: 'dev-api',
  apply: 'serve',
  configureServer(server) {
    Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ''));
    server.middlewares.use('/api/personalize', async (req, res) => {
      const chunks: Buffer[] = [];
      for await (const chunk of req) chunks.push(chunk as Buffer);
      const { personalize } = await server.ssrLoadModule(
        '/server/personalize.ts',
      );
      const response: Response = await personalize(
        new Request(`http://localhost${req.url ?? ''}`, {
          method: req.method,
          headers: { 'content-type': 'application/json' },
          body: req.method === 'POST' ? Buffer.concat(chunks) : undefined,
        }),
      );
      res.statusCode = response.status;
      res.setHeader('content-type', 'application/json');
      res.end(await response.text());
    });
  },
});

export default defineConfig({
  base: './',
  plugins: [react(), viteTsconfigPaths(), devApi()],
  server: {
    port: 3000,
  },
  preview: {
    port: 3000,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/testing/setup-tests.ts',
    exclude: ['**/node_modules/**', '**/e2e/**'],
    coverage: {
      include: ['src/**'],
    },
  },
  optimizeDeps: { exclude: ['fsevents'] },
  build: {
    rollupOptions: {
      external: ['fs/promises'],
      output: {
        experimentalMinChunkSize: 3500,
      },
    },
  },
});
