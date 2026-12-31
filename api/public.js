// Vercel serverless version of server.js GET /api/public.
// Public snapshot only (site config, teachers, subjects, courses) via
// Firestore REST with public read rules. No secrets involved.
const PROJECT_ID = 'frame-edu-42b9d';
const DB_ID = '(default)';
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/${encodeURIComponent(DB_ID)}/documents`;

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
  return { id: doc.name.split('/').pop(), ...fromFsFields(doc.fields) };
}

export default async function handler(req, res) {
  try {
    const siteTask = fetch(`${BASE}/site/config`, { signal: AbortSignal.timeout(8000) }).then(async (r) => {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(`site/config ${r.status}`);
      return fromFsFields((await r.json()).fields);
    });
    const colTask = (colName) =>
      fetch(`${BASE}:runQuery`, {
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
      siteTask, colTask('teachers'), colTask('subjects'), colTask('courses'),
    ]);
    res.setHeader('Cache-Control', 'public, max-age=30, stale-while-revalidate=120');
    return res.status(200).json({ site, teachers, subjects, courses });
  } catch (err) {
    console.warn('Public snapshot failed:', err && err.message ? err.message : err);
    return res.status(503).json({ error: 'Public snapshot unavailable' });
  }
}
