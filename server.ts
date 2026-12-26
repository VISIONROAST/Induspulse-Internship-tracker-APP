import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { apiRouter } from './server/apiRouter.ts';
import { startBackgroundScheduler } from './server/services/scheduler.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.NODE_ENV === 'production'
    ? (Number(process.env.PORT) || 3000)
    : 3000;

  app.use(express.json());

  // Mount API router
  app.use('/api', apiRouter);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static assets from dist in production
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));

    app.get('*', (_req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[IndusPulse Server] Running on http://0.0.0.0:${PORT}`);
    // Start background periodic scheduler
    startBackgroundScheduler(45);
  });
}

startServer().catch((err) => {
  console.error('[IndusPulse Server] Startup error:', err);
  process.exit(1);
});
