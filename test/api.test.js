import { test, before } from 'node:test';
import assert from 'node:assert/strict';
process.env.PGLITE_DIR = '';          // in-memory database for tests
delete process.env.DATABASE_URL;
delete process.env.ANTHROPIC_API_KEY;
delete process.env.ANTHROPIC_AUTH_TOKEN;
const { createApp } = await import('../src/routes.js');

let base;
before(async () => {
  const srv = createApp().listen(0);
  await new Promise(r => srv.once('listening', r));
  base = `http://127.0.0.1:${srv.address().port}`;
  srv.unref();
});

function client() {
  let cookie = '';
  return async (path, { method = 'GET', json, body, headers = {}, csrf = true } = {}) => {
    const h = { ...headers };
    if (csrf) h['x-forme'] = '1';
    if (cookie) h.cookie = cookie;
    if (json !== undefined) { h['content-type'] = 'application/json'; body = JSON.stringify(json); }
    const r = await fetch(base + '/api' + path, { method, headers: h, body });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const type = r.headers.get('content-type') || '';
    return { status: r.status, headers: r.headers, body: type.includes('json') ? await r.json() : Buffer.from(await r.arrayBuffer()) };
  };
}
const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4]);

test('sign up, log in, save and read docs', async () => {
  const a = client();
  assert.equal((await a('/data')).status, 401);
  let r = await a('/auth/signup', { method: 'POST', json: { email: 'Ana@Example.com', password: 'longenough1', handle: '@ana.style' } });
  assert.equal(r.status, 201);
  assert.deepEqual(r.body.user, { email: 'ana@example.com', handle: 'ana.style' });
  r = await a('/docs/i1', { method: 'PUT', json: { kind: 'item', id: 'i1', name: 'Blazer' } });
  assert.equal(r.status, 200);
  r = await a('/data');
  assert.deepEqual(r.body.docs.map(d => d.name), ['Blazer']);

  const b = client();
  r = await b('/auth/login', { method: 'POST', json: { email: 'ana@example.com', password: 'wrong-password' } });
  assert.equal(r.status, 401);
  r = await b('/auth/login', { method: 'POST', json: { email: 'ana@example.com', password: 'longenough1' } });
  assert.equal(r.status, 200);
  assert.equal((await b('/data')).body.docs.length, 1);
  await b('/auth/logout', { method: 'POST' });
  assert.equal((await b('/data')).status, 401);
});

test('signup validation and unique email and username', async () => {
  const a = client();
  assert.equal((await a('/auth/signup', { method: 'POST', json: { email: 'bad', password: 'longenough1', handle: 'okname' } })).body.field, 'email');
  assert.equal((await a('/auth/signup', { method: 'POST', json: { email: 'x@y.co', password: 'short', handle: 'okname' } })).body.field, 'password');
  assert.equal((await a('/auth/signup', { method: 'POST', json: { email: 'x@y.co', password: 'longenough1', handle: 'Alex Dresses' } })).body.field, 'handle');
  assert.equal((await a('/auth/signup', { method: 'POST', json: { email: 'ana@example.com', password: 'longenough1', handle: 'other' } })).status, 409);
  assert.equal((await a('/auth/signup', { method: 'POST', json: { email: 'new@example.com', password: 'longenough1', handle: 'ana.style' } })).status, 409);
});

test('users cannot see each other\'s data or photos', async () => {
  const a = client(), b = client();
  await a('/auth/signup', { method: 'POST', json: { email: 'a2@example.com', password: 'longenough1', handle: 'usera' } });
  await b('/auth/signup', { method: 'POST', json: { email: 'b2@example.com', password: 'longenough1', handle: 'userb' } });
  await a('/docs/secret', { method: 'PUT', json: { kind: 'item', id: 'secret', name: 'A only' } });
  const up = await a('/uploads', { method: 'POST', body: JPEG, headers: { 'content-type': 'image/jpeg' } });
  assert.equal(up.status, 201);
  assert.equal((await a(up.body.url.slice(4))).status, 200);
  assert.equal((await b(up.body.url.slice(4))).status, 404);
  assert.equal((await b('/data')).body.docs.length, 0);
  await b('/docs/secret', { method: 'DELETE' });
  assert.equal((await a('/data')).body.docs.length, 1);
});

test('rejects bad uploads, bad docs, and requests without the CSRF header', async () => {
  const a = client();
  await a('/auth/signup', { method: 'POST', json: { email: 'c@example.com', password: 'longenough1', handle: 'userc' } });
  assert.equal((await a('/uploads', { method: 'POST', body: Buffer.from('<svg/>'), headers: { 'content-type': 'image/png' } })).status, 415);
  assert.equal((await a('/docs/x', { method: 'PUT', json: { kind: 'evil', id: 'x' } })).status, 400);
  assert.equal((await a('/docs/me', { method: 'PUT', json: { kind: 'item', id: 'me' } })).status, 400);
  assert.equal((await a('/docs/x', { method: 'PUT', json: { kind: 'item', id: 'x' }, csrf: false })).status, 403);
  assert.equal((await a('/docs/me', { method: 'PUT', json: { kind: 'me', id: 'me', handle: 'usera' } })).status, 409);
});

test('profile handle change, data wipe keeps profile, account deletion', async () => {
  const a = client();
  await a('/auth/signup', { method: 'POST', json: { email: 'd@example.com', password: 'longenough1', handle: 'userd' } });
  assert.equal((await a('/docs/me', { method: 'PUT', json: { kind: 'me', id: 'me', name: 'Dee', handle: 'dee.new' } })).status, 200);
  assert.equal((await a('/me')).body.user.handle, 'dee.new');
  await a('/docs/i9', { method: 'PUT', json: { kind: 'item', id: 'i9' } });
  await a('/data', { method: 'DELETE' });
  assert.deepEqual((await a('/data')).body.docs.map(d => d.id), ['me']);
  const ex = await a('/export');
  assert.match(ex.headers.get('content-disposition'), /attachment/);
  assert.equal((await a('/account', { method: 'DELETE' })).status, 200);
  assert.equal((await a('/auth/login', { method: 'POST', json: { email: 'd@example.com', password: 'longenough1' } })).status, 401);
});

test('AI endpoints need an account and report when no API key is set', async () => {
  const a = client();
  assert.equal((await a('/ai/style', { method: 'POST', json: { prompt: 'hi' } })).status, 401);
  await a('/auth/signup', { method: 'POST', json: { email: 'e@example.com', password: 'longenough1', handle: 'usere' } });
  assert.equal((await a('/config')).body.ai, false);
  const r = await a('/ai/style', { method: 'POST', json: { prompt: 'hi' } });
  assert.equal(r.status, 503);
  assert.equal((await a('/ai/style', { method: 'POST', json: { prompt: 'hi', images: [{ mime: 'image/png', data: 'AAAA' }] } })).status, 400);
});
