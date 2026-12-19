import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const distIndex = path.join(distDir, 'index.html');
const distAssets = path.join(distDir, 'assets');
const srcAssets = path.join(root, 'src', 'assets');

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else if (entry.isFile()) fs.copyFileSync(from, to);
  }
}

if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
  copyDir(srcAssets, path.join(distDir, 'src', 'assets'));
}

if (fs.existsSync(distIndex) && fs.existsSync(distAssets)) {
  const heroFile = fs
    .readdirSync(distAssets)
    .find(
      (file) =>
        file.startsWith('hero_fajar_back_podium_') && file.endsWith('.webp'),
    );

  if (heroFile) {
    let html = fs.readFileSync(distIndex, 'utf8');
    if (!html.includes('rel="preload" as="image"')) {
      const tag = `<link rel="preload" as="image" href="/assets/${heroFile}" fetchpriority="high">`;
      html = html.replace('</head>', `  ${tag}\n  </head>`);
      fs.writeFileSync(distIndex, html);
    }
  }
}
