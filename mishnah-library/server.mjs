import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT || 5180);

const MOUNTS = {
  '/uktzin': path.join(workspaceRoot, 'masechet-uktzin', 'dist'),
  '/yadayim': path.join(workspaceRoot, 'masechet-yadayim', 'dist'),
  '/tevul-yom': path.join(workspaceRoot, 'masechet-tevul-yom', 'dist'),
  '/makhshirin': path.join(workspaceRoot, 'masechet-makhshirin', 'dist'),
  '/bikkurim': path.join(workspaceRoot, 'masechet-bikkurim', 'dist'),
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

  if (urlPath === '/' || urlPath === '/index.html') {
    const html = fs.readFileSync(path.join(__dirname, 'index.html'));
    res.writeHead(200, { 'Content-Type': MIME['.html'] });
    res.end(html);
    return;
  }

  for (const [prefix, distDir] of Object.entries(MOUNTS)) {
    if (urlPath === prefix) {
      res.writeHead(302, { Location: `${prefix}/` });
      res.end();
      return;
    }
    if (urlPath.startsWith(`${prefix}/`)) {
      let rel = urlPath.slice(prefix.length + 1) || 'index.html';
      const candidate = path.resolve(distDir, rel);
      if (!candidate.startsWith(path.resolve(distDir))) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        const ext = path.extname(candidate).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        fs.createReadStream(candidate).pipe(res);
        return;
      }
      res.writeHead(404);
      res.end(`Not found: ${urlPath}`);
      return;
    }
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Mishnah Illustrated Library listening at http://localhost:${PORT}/`);
});
