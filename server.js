// Local server: serves the app and the API on one port.
import { createApp } from './src/app.js';

const port = Number(process.env.PORT) || 3000;
createApp({ serveStatic: true }).listen(port, () => console.log(`FORME running at http://localhost:${port}`));
