import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, '_site');

const TRACTATES = [
  { dir: 'masechet-uktzin', mount: 'uktzin', audit: true },
  { dir: 'masechet-bikkurim', mount: 'bikkurim', audit: true },
  { dir: 'masechet-yadayim', mount: 'yadayim', audit: true },
  { dir: 'masechet-tevul-yom', mount: 'tevul-yom', audit: true },
  { dir: 'masechet-makhshirin', mount: 'makhshirin', audit: true },
];

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log('Cleaning _site output directory...');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// Prevent Jekyll from ignoring anything on GitHub Pages
fs.writeFileSync(path.join(outDir, '.nojekyll'), '');

// Copy unified library portal homepage
fs.copyFileSync(
  path.join(root, 'mishnah-library', 'index.html'),
  path.join(outDir, 'index.html')
);

// Copy Cloudflare Pages Functions (/api/notes) if present
const functionsDir = path.join(root, 'functions');
if (fs.existsSync(functionsDir)) {
  copyDir(functionsDir, path.join(outDir, 'functions'));
}

const skipInstall = process.env.SKIP_INSTALL === '1';

for (const t of TRACTATES) {
  const cwd = path.join(root, t.dir);
  console.log(`\n=== Building ${t.dir} -> /${t.mount}/ ===`);
  if (!skipInstall && !fs.existsSync(path.join(cwd, 'node_modules'))) {
    execSync('npm ci', { cwd, stdio: 'inherit' });
  }
  if (t.audit) {
    execSync('npm run audit:nikud', { cwd, stdio: 'inherit' });
  }
  execSync('npm run build', { cwd, stdio: 'inherit' });
  copyDir(path.join(cwd, 'dist'), path.join(outDir, t.mount));
}

console.log('\nUnified static site built cleanly into _site/');
