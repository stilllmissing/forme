// Database access. Production uses Postgres from DATABASE_URL (for example Neon on Vercel).
// Without DATABASE_URL it falls back to PGlite, an embedded Postgres, so the app runs with no setup.
import pg from 'pg';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  handle TEXT NOT NULL UNIQUE,
  pw_hash TEXT NOT NULL,
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
CREATE TABLE IF NOT EXISTS docs (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  id TEXT NOT NULL,
  kind TEXT NOT NULL,
  data JSONB NOT NULL,
  updated_at BIGINT NOT NULL,
  PRIMARY KEY (user_id, id)
);
CREATE TABLE IF NOT EXISTS uploads (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime TEXT NOT NULL,
  bytes BYTEA NOT NULL,
  created_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS uploads_user ON uploads(user_id);
CREATE TABLE IF NOT EXISTS hits (
  bucket TEXT NOT NULL,
  at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS hits_bucket ON hits(bucket, at);
`;

let ready = null;

async function open() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  let db;
  if (url) {
    const pool = new pg.Pool({ connectionString: url, max: 3, ssl: /localhost|127\.0\.0\.1/.test(url) ? false : { rejectUnauthorized: false } });
    db = { kind: 'postgres', persistent: true, query: (text, params) => pool.query(text, params), end: () => pool.end() };
  } else {
    const { PGlite } = await import('@electric-sql/pglite');
    // On Vercel the filesystem is read-only except /tmp, and /tmp does not last; there it is a demo store only.
    const dir = process.env.PGLITE_DIR ?? (process.env.VERCEL ? undefined : './.data/pg');
    const lite = dir ? new PGlite(dir) : new PGlite();
    db = { kind: 'pglite', persistent: !!dir && !process.env.VERCEL, query: (text, params) => lite.query(text, params), end: () => lite.close() };
    if (process.env.VERCEL) console.warn('FORME: DATABASE_URL is not set, so data is kept in memory and will be lost. Connect a Postgres database.');
  }
  for (const stmt of SCHEMA.split(';').map(s => s.trim()).filter(Boolean)) await db.query(stmt);
  return db;
}

export function getDb() {
  if (!ready) ready = open().catch(e => { ready = null; throw e; });
  return ready;
}

export async function q(text, params = []) {
  const db = await getDb();
  return (await db.query(text, params)).rows;
}

// Sliding-window rate limit kept in the database, so it holds across serverless instances.
export async function limited(bucket, max, windowMs) {
  const now = Date.now();
  await q('DELETE FROM hits WHERE bucket = $1 AND at < $2', [bucket, now - windowMs]);
  const [{ n }] = await q('SELECT COUNT(*)::int AS n FROM hits WHERE bucket = $1', [bucket]);
  if (n >= max) return true;
  await q('INSERT INTO hits (bucket, at) VALUES ($1, $2)', [bucket, now]);
  return false;
}
