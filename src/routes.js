import express from 'express';
import { q, limited, getDb } from './db.js';
import { hashPassword, checkPassword, startSession, endSession, loadUser, requireUser, newId, EMAIL_RE, HANDLE_RE } from './auth.js';
import { runTask, aiEnabled, HttpError } from './ai.js';

export const KINDS = new Set(['item', 'look', 'entry', 'plan', 'inspo', 'prefs', 'me']);
const ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_DOC = 200_000;
const IMG = { 'image/jpeg': [0xff, 0xd8, 0xff], 'image/png': [0x89, 0x50, 0x4e, 0x47], 'image/webp': [0x52, 0x49, 0x46, 0x46] };
const sniff = (buf, mime) => IMG[mime] && IMG[mime].every((b, i) => buf[i] === b);

export const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; object-src 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(self), microphone=(), geolocation=()',
};

const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const ipOf = req => req.ip || 'unknown';

export function createApp({ serveStatic = false } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use((req, res, next) => { res.set(SECURITY_HEADERS); next(); });

  const api = express.Router();
  api.use((req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
  // CSRF guard: state-changing requests must carry a header a cross-site form cannot send.
  api.use((req, res, next) => {
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && req.get('x-forme') !== '1')
      return res.status(403).json({ error: 'Missing request header.' });
    next();
  });
  api.use(wrap(loadUser));

  api.get('/config', wrap(async (req, res) => {
    const db = await getDb();
    res.json({ ai: aiEnabled(), persistent: db.persistent });
  }));

  /* ---------- accounts ---------- */
  const json = express.json({ limit: '300kb' });

  api.post('/auth/signup', json, wrap(async (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const handle = String(req.body?.handle || '').trim().toLowerCase().replace(/^@/, '');
    if (!EMAIL_RE.test(email) || email.length > 254) return res.status(400).json({ error: 'Enter a valid email address.', field: 'email' });
    if (password.length < 8 || password.length > 200) return res.status(400).json({ error: 'Passwords need at least 8 characters.', field: 'password' });
    if (!HANDLE_RE.test(handle)) return res.status(400).json({ error: 'Usernames are 3–20 letters, numbers, dots or underscores.', field: 'handle' });
    if (await limited('signup:' + ipOf(req), 10, 3600e3)) return res.status(429).json({ error: 'Too many sign-ups from here. Try again later.' });
    const taken = await q('SELECT email, handle FROM users WHERE email = $1 OR handle = $2', [email, handle]);
    if (taken.some(r => r.email === email)) return res.status(409).json({ error: 'That email already has an account. Log in instead.', field: 'email' });
    if (taken.length) return res.status(409).json({ error: 'That username is taken.', field: 'handle' });
    const id = newId('u');
    try {
      await q('INSERT INTO users (id, email, handle, pw_hash, created_at) VALUES ($1, $2, $3, $4, $5)', [id, email, handle, await hashPassword(password), Date.now()]);
    } catch (e) {
      if (e.code === '23505') return res.status(409).json({ error: 'That email or username was just taken.' });
      throw e;
    }
    await startSession(res, id);
    res.status(201).json({ user: { email, handle } });
  }));

  api.post('/auth/login', json, wrap(async (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (await limited('login:' + email, 10, 900e3) || await limited('loginip:' + ipOf(req), 50, 900e3))
      return res.status(429).json({ error: 'Too many attempts. Wait a few minutes and try again.' });
    const [u] = await q('SELECT id, email, handle, pw_hash FROM users WHERE email = $1', [email]);
    const ok = u ? await checkPassword(password, u.pw_hash) : (await hashPassword(password), false);
    if (!ok) return res.status(401).json({ error: 'Email or password is incorrect.' });
    await startSession(res, u.id);
    res.json({ user: { email: u.email, handle: u.handle } });
  }));

  api.post('/auth/logout', wrap(async (req, res) => { await endSession(req, res); res.json({ ok: true }); }));

  api.get('/me', (req, res) => res.json({ user: req.user ? { email: req.user.email, handle: req.user.handle } : null }));

  api.delete('/account', requireUser, wrap(async (req, res) => {
    await q('DELETE FROM users WHERE id = $1', [req.user.id]);
    res.clearCookie('forme_session', { path: '/' });
    res.json({ ok: true });
  }));

  /* ---------- wardrobe data ---------- */
  api.get('/data', requireUser, wrap(async (req, res) => {
    const rows = await q('SELECT data FROM docs WHERE user_id = $1 ORDER BY updated_at', [req.user.id]);
    res.json({ user: { email: req.user.email, handle: req.user.handle }, docs: rows.map(r => r.data) });
  }));

  async function saveDoc(user, doc) {
    if (!doc || typeof doc !== 'object' || Array.isArray(doc)) throw new HttpError(400, 'Invalid item.');
    if (!ID_RE.test(String(doc.id)) || !KINDS.has(doc.kind)) throw new HttpError(400, 'Invalid item.');
    if ((doc.kind === 'me') !== (doc.id === 'me') || (doc.kind === 'prefs') !== (doc.id === 'prefs')) throw new HttpError(400, 'Invalid item.');
    if (JSON.stringify(doc).length > MAX_DOC) throw new HttpError(413, 'That item is too large.');
    if (doc.kind === 'me') {
      const handle = String(doc.handle || '').toLowerCase();
      if (!HANDLE_RE.test(handle)) throw new HttpError(400, 'Usernames are 3–20 letters, numbers, dots or underscores.');
      if (handle !== user.handle) {
        try { await q('UPDATE users SET handle = $1 WHERE id = $2', [handle, user.id]); }
        catch (e) { if (e.code === '23505') throw new HttpError(409, 'That username is taken.'); throw e; }
        user.handle = handle;
      }
      doc = { ...doc, handle };
    }
    await q(`INSERT INTO docs (user_id, id, kind, data, updated_at) VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT (user_id, id) DO UPDATE SET kind = EXCLUDED.kind, data = EXCLUDED.data, updated_at = EXCLUDED.updated_at`,
      [user.id, doc.id, doc.kind, JSON.stringify(doc), Date.now()]);
    return doc;
  }

  api.put('/docs/:id', requireUser, json, wrap(async (req, res) => {
    if (req.body?.id !== req.params.id) return res.status(400).json({ error: 'Invalid item.' });
    res.json({ doc: await saveDoc(req.user, req.body) });
  }));

  // Used once, when someone who explored without an account signs up: moves their local closet in.
  api.post('/docs/import', requireUser, express.json({ limit: '4mb' }), wrap(async (req, res) => {
    const docs = Array.isArray(req.body?.docs) ? req.body.docs.slice(0, 1000) : [];
    let n = 0;
    for (const d of docs) { try { await saveDoc(req.user, d); n++; } catch (e) { if (!(e instanceof HttpError)) throw e; } }
    res.json({ imported: n });
  }));

  api.delete('/docs/:id', requireUser, wrap(async (req, res) => {
    await q('DELETE FROM docs WHERE user_id = $1 AND id = $2', [req.user.id, req.params.id]);
    res.json({ ok: true });
  }));

  api.delete('/data', requireUser, wrap(async (req, res) => {
    // Clears the closet but keeps the account profile and its avatar photo.
    const [me] = await q("SELECT data FROM docs WHERE user_id = $1 AND id = 'me'", [req.user.id]);
    const keep = String(me?.data?.avatar || '').replace('/api/uploads/', '');
    await q("DELETE FROM docs WHERE user_id = $1 AND id <> 'me'", [req.user.id]);
    await q('DELETE FROM uploads WHERE user_id = $1 AND id <> $2', [req.user.id, keep]);
    res.json({ ok: true });
  }));

  api.get('/export', requireUser, wrap(async (req, res) => {
    const rows = await q('SELECT data FROM docs WHERE user_id = $1 ORDER BY updated_at', [req.user.id]);
    res.set('Content-Disposition', `attachment; filename="forme-export-${new Date().toISOString().slice(0, 10)}.json"`);
    res.json({ exported: new Date().toISOString(), account: { email: req.user.email, handle: req.user.handle }, docs: rows.map(r => r.data) });
  }));

  /* ---------- private photos ---------- */
  api.post('/uploads', requireUser, express.raw({ type: Object.keys(IMG), limit: '4mb' }), wrap(async (req, res) => {
    const mime = req.get('content-type');
    if (!Buffer.isBuffer(req.body) || !req.body.length || !sniff(req.body, mime)) return res.status(415).json({ error: 'Upload a JPEG, PNG or WebP image.' });
    if (await limited('up:' + req.user.id, 300, 3600e3)) return res.status(429).json({ error: 'Too many uploads. Try again later.' });
    const id = newId('p');
    await q('INSERT INTO uploads (id, user_id, mime, bytes, created_at) VALUES ($1, $2, $3, $4, $5)', [id, req.user.id, mime, req.body, Date.now()]);
    res.status(201).json({ url: '/api/uploads/' + id });
  }));

  api.get('/uploads/:id', requireUser, wrap(async (req, res) => {
    const [row] = await q('SELECT mime, bytes FROM uploads WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
    if (!row) return res.status(404).end();
    res.set({ 'Content-Type': row.mime, 'Cache-Control': 'private, max-age=31536000, immutable' });
    res.send(Buffer.from(row.bytes));
  }));

  /* ---------- AI stylist ---------- */
  api.post('/ai/:task', requireUser, express.json({ limit: '4mb' }), wrap(async (req, res) => {
    const prompt = String(req.body?.prompt || '');
    if (!prompt || prompt.length > 30000) return res.status(400).json({ error: 'Invalid request.' });
    const images = (Array.isArray(req.body?.images) ? req.body.images : []).slice(0, 1).map(i => ({ mime: String(i?.mime), data: String(i?.data || '') }));
    for (const i of images) if (!IMG[i.mime] || !i.data || !sniff(Buffer.from(i.data.slice(0, 16), 'base64'), i.mime)) return res.status(400).json({ error: 'Invalid image.' });
    if (await limited('ai:' + req.user.id, 40, 3600e3)) return res.status(429).json({ error: 'You have used the stylist a lot this hour. Try again later.' });
    res.json({ result: await runTask(req.params.task, prompt, images) });
  }));

  api.use((req, res) => res.status(404).json({ error: 'Not found.' }));
  app.use('/api', api);

  if (serveStatic) app.use(express.static('public', { extensions: ['html'] }));

  // Errors: known ones carry a status; anything else is logged and hidden.
  app.use((err, req, res, _next) => {
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'That is too large.' });
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid request.' });
    console.error(err);
    res.status(500).json({ error: 'Something went wrong. Try again.' });
  });
  return app;
}
