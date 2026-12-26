import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const siteDir = path.join(root, '_site');

if (!fs.existsSync(siteDir)) {
  console.log('_site/ not found; building unified site first...');
  execSync('node scripts/build-site.mjs', {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, SKIP_INSTALL: '1' },
  });
}

const remoteUrl = execSync('git remote get-url origin', { cwd: root, encoding: 'utf8' }).trim();
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mishnah-gh-pages-'));

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}

try {
  copyDir(siteDir, tmpDir);
  execSync('git init -b gh-pages', { cwd: tmpDir, stdio: 'inherit' });
  execSync('git add -A', { cwd: tmpDir, stdio: 'inherit' });
  execSync('git commit -m "Deploy Mishnah Illustrated Library to GitHub Pages"', {
    cwd: tmpDir,
    stdio: 'inherit',
  });
  execSync(`git remote add origin "${remoteUrl}"`, { cwd: tmpDir, stdio: 'inherit' });
  execSync('git push --force origin gh-pages', { cwd: tmpDir, stdio: 'inherit' });
  console.log('\nDeployed _site/ cleanly to gh-pages branch!');
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
