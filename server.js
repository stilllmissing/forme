// Entry point. On Vercel the exported app runs as a function and public/ is served from the CDN.
// Locally it also serves public/ and listens on PORT.
import express from 'express';
import { readFileSync } from 'node:fs';
import { createApp } from './src/routes.js';

const app = createApp();
// On Vercel the CDN serves public/ but not the bare root, so the app answers "/" itself.
const home = readFileSync(new URL('./public/index.html', import.meta.url));
app.get('/', (req, res) => res.type('html').set('Cache-Control', 'public, max-age=0, must-revalidate').send(home));
app.use(express.static('public', { extensions: ['html'] }));
export default app;

if (!process.env.VERCEL) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => console.log(`FORME running at http://localhost:${port}`));
}
