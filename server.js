// Entry point. On Vercel the exported app runs as a function and public/ is served from the CDN.
// Locally it also serves public/ and listens on PORT.
import express from 'express';
import { createApp } from './src/routes.js';

const app = createApp();
app.use(express.static('public', { extensions: ['html'] }));
export default app;

if (!process.env.VERCEL) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => console.log(`FORME running at http://localhost:${port}`));
}
