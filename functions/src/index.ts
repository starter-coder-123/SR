
import { https } from 'firebase-functions';
import next from 'next';

const isDev = process.env.NODE_ENV !== 'production';

const server = next({
  dev: isDev,
  // the absolute path from the package.json file that starts the server
  // make sure to replace the path with your project name
  conf: { distDir: '.next' },
});

const nextjsHandle = server.getRequestHandler();

export const nextApp = https.onRequest((req, res) => {
  return server.prepare().then(() => nextjsHandle(req, res));
});
