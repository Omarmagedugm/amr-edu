import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// Keep the local preview URL stable while still allowing hosting platforms to
// provide their own PORT value.
const PORT = Number(process.env.PORT) || 4177;
const HOST = '0.0.0.0';

const ALLOWED_ASSETS = new Map([
  ['/index.html', 'index.html'],
  ['/styles.css', 'styles.css'],
  ['/app.js', 'app.js'],
  ['/firebase-client.js', 'firebase-client.js'],
  ['/firebase-applet-config.json', 'firebase-applet-config.json'],
]);

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }
  const asset = ALLOWED_ASSETS.get(req.path);
  if (asset) {
    return res.sendFile(path.join(__dirname, asset));
  }
  if (req.path === '/') {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  return next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }
  if (!path.extname(req.path)) {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  return res.status(404).end();
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
