import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// Keep the local preview URL stable while still allowing hosting platforms to
// provide their own PORT value.
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ALLOWED_ASSETS = new Map([
  ['/index.html', { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-cache' }],
  ['/styles.css', { file: 'styles.css', type: 'text/css; charset=utf-8', cache: 'public, max-age=300, stale-while-revalidate=86400' }],
  ['/app.js', { file: 'app.js', type: 'application/javascript; charset=utf-8', cache: 'public, max-age=300, stale-while-revalidate=86400' }],
  ['/firebase-client.js', { file: 'firebase-client.js', type: 'application/javascript; charset=utf-8', cache: 'public, max-age=300, stale-while-revalidate=86400' }],
  ['/firebase-applet-config.json', { file: 'firebase-applet-config.json', type: 'application/json; charset=utf-8', cache: 'no-cache' }],
  ['/manifest.webmanifest', { file: 'manifest.webmanifest', type: 'application/manifest+json; charset=utf-8', cache: 'no-cache' }],
  ['/sw.js', { file: 'sw.js', type: 'application/javascript; charset=utf-8', cache: 'no-cache', sw: true }],
]);

const assetCache = new Map();

function sendOptimizedAsset(req, res, meta) {
  const fullPath = path.join(__dirname, meta.file);
  const stat = fs.statSync(fullPath);
  const etag = `"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  res.setHeader('Content-Type', meta.type);
  res.setHeader('Cache-Control', meta.cache);
  res.setHeader('ETag', etag);
  res.setHeader('Vary', 'Accept-Encoding');
  if (meta.sw) res.setHeader('Service-Worker-Allowed', '/');

  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end();
  }

  let cached = assetCache.get(fullPath);
  if (!cached || cached.etag !== etag) {
    const raw = fs.readFileSync(fullPath);
    const gz = zlib.gzipSync(raw, { level: 6 });
    cached = { etag, raw, gz };
    assetCache.set(fullPath, cached);
  }

  const acceptGzip = /\bgzip\b/i.test(String(req.headers['accept-encoding'] || ''));
  if (acceptGzip) {
    res.setHeader('Content-Encoding', 'gzip');
    return res.status(200).end(req.method === 'HEAD' ? undefined : cached.gz);
  }
  return res.status(200).end(req.method === 'HEAD' ? undefined : cached.raw);
}

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

function fromFsValue(v) {
  if (!v || typeof v !== 'object') return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('booleanValue' in v) return Boolean(v.booleanValue);
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromFsValue);
  if ('mapValue' in v) return fromFsFields(v.mapValue.fields);
  return null;
}

function fromFsFields(fields) {
  const out = {};
  if (!fields || typeof fields !== 'object') return out;
  for (const [k, v] of Object.entries(fields)) out[k] = fromFsValue(v);
  return out;
}

function fromFsDoc(doc) {
  if (!doc || !doc.name) return null;
  const id = doc.name.split('/').pop();
  return { id, ...fromFsFields(doc.fields) };
}

let pubCache = null; // { ts, raw, gz, etag }
let pubInflight = null;
const PUB_FRESH_MS = 30_000;
const PUB_STALE_MS = 180_000;

async function fetchPublicSnapshotFromFirestore() {
  const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8'));
  const projectId = String(cfg.projectId || '').trim();
  const dbId = String(cfg.firestoreDatabaseId || '(default)').trim();
  if (!projectId) throw new Error('Missing projectId');
  const base = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/${encodeURIComponent(dbId)}/documents`;

  const siteTask = fetch(`${base}/site/config`, { signal: AbortSignal.timeout(8000) }).then(async (r) => {
    if (r.status === 404) return null;
    if (!r.ok) throw new Error(`site/config ${r.status}`);
    const j = await r.json();
    return fromFsFields(j.fields);
  });

  const colTask = (colName) =>
    fetch(`${base}:runQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ structuredQuery: { from: [{ collectionId: colName }], limit: 50 } }),
      signal: AbortSignal.timeout(8000),
    }).then(async (r) => {
      if (!r.ok) throw new Error(`${colName} ${r.status}`);
      const rows = await r.json();
      return Array.isArray(rows) ? rows.map((x) => fromFsDoc(x.document)).filter(Boolean) : [];
    });

  const [site, teachers, subjects, courses] = await Promise.all([
    siteTask,
    colTask('teachers'),
    colTask('subjects'),
    colTask('courses'),
  ]);
  const raw = Buffer.from(JSON.stringify({ site, teachers, subjects, courses }));
  const gz = zlib.gzipSync(raw, { level: 6 });
  const etag = `"pub-${Date.now().toString(36)}-${raw.length.toString(36)}"`;
  pubCache = { ts: Date.now(), raw, gz, etag };
  return pubCache;
}

function refreshPublicCache() {
  if (!pubInflight) {
    pubInflight = fetchPublicSnapshotFromFirestore().finally(() => {
      pubInflight = null;
    });
  }
  return pubInflight;
}

app.get('/api/public', async (req, res) => {
  try {
    const now = Date.now();
    let entry = pubCache;
    if (!entry || now - entry.ts > PUB_STALE_MS) {
      try {
        entry = await refreshPublicCache();
      } catch (err) {
        if (!entry) throw err;
        console.warn('Serving stale public cache after refresh error:', err && err.message ? err.message : err);
      }
    } else if (now - entry.ts > PUB_FRESH_MS) {
      refreshPublicCache().catch(() => {});
    }
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=30, stale-while-revalidate=120');
    res.setHeader('ETag', entry.etag);
    res.setHeader('Vary', 'Accept-Encoding');
    if (req.headers['if-none-match'] === entry.etag) return res.status(304).end();
    if (/\bgzip\b/i.test(String(req.headers['accept-encoding'] || ''))) {
      res.setHeader('Content-Encoding', 'gzip');
      return res.status(200).end(entry.gz);
    }
    return res.status(200).end(entry.raw);
  } catch (err) {
    console.warn('Public snapshot cache failed:', err && err.message ? err.message : err);
    return res.status(503).json({ error: 'Public snapshot unavailable' });
  }
});

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }
  const meta = ALLOWED_ASSETS.get(req.path === '/' ? '/index.html' : req.path);
  if (meta) {
    try {
      return sendOptimizedAsset(req, res, meta);
    } catch {
      return next();
    }
  }
  return next();
});

app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d', etag: true }));

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }
  if (!path.extname(req.path)) {
    const meta = ALLOWED_ASSETS.get('/index.html');
    try {
      return sendOptimizedAsset(req, res, meta);
    } catch {
      return res.sendFile(path.join(__dirname, 'index.html'));
    }
  }
  return res.status(404).end();
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
  setTimeout(() => refreshPublicCache().catch(() => {}), 50);
});
