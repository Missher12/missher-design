import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const BLOCKED_EXACT = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
]);

app.use((req, res, next) => {
  const normalizedPath = req.path.toLowerCase();
  if (
    BLOCKED_EXACT.has(normalizedPath) ||
    normalizedPath.startsWith('/node_modules/') ||
    normalizedPath === '/node_modules' ||
    normalizedPath.split('/').some((seg) => seg.startsWith('.'))
  ) {
    return res.status(404).send('Not Found');
  }
  next();
});

app.use(
  express.static(__dirname, {
    index: 'index.html',
    dotfiles: 'ignore',
    etag: true,
  })
);

app.listen(PORT, HOST, () => {
  console.log(`Static studio server listening on http://${HOST}:${PORT}`);
});
