import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

import { connectDB } from './server/config/db';
import userRoutes from './server/routes/user.routes';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

/* ============================
   🔹 Backend setup (START)
   ============================ */

// Parse JSON bodies
app.use(express.json());
async function bootstrap() {
  // 🔹 Connect DB FIRST
  await connectDB();

  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) throw error;
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}



// Register APIs
app.use('/api/users', userRoutes);

/* ============================
   🔹 Backend setup (END)
   ============================ */

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering Angular (SSR)
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server
 */


if (isMainModule(import.meta.url) || process.env['pm_id']) {
  bootstrap().catch(err => {
    console.error('Failed to start server', err);
    process.exit(1);
  });
}

/**
 * Request handler for Angular CLI / serverless
 */
export const reqHandler = createNodeRequestHandler(app);
