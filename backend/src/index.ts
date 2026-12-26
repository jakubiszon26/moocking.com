import { app } from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`[moocking-backend] Serwer działa na http://localhost:${env.port}`);
});
