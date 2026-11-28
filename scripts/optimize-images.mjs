import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcImagesDir = path.join(rootDir, 'assets', 'images');
const outImagesDir = path.join(rootDir, 'out', 'assets', 'images');

const RASTER_EXTS = new Set(['.png', '.jpg', '.jpeg']);
const EMIT_EXTS = new Set(['.webp', '.svg']);

function walkFiles(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, list);
    else list.push(full);
  }
  return list;
}

export async function optimizeAndCopyImages() {
  if (!fs.existsSync(srcImagesDir)) {
    console.log('No assets/images directory yet; skipping image optimization.');
    return { converted: 0, copied: 0 };
  }

  let converted = 0;
  for (const fullPath of walkFiles(srcImagesDir)) {
    const ext = path.extname(fullPath).toLowerCase();
    if (!RASTER_EXTS.has(ext)) continue;

    const beforeBytes = fs.statSync(fullPath).size;
    const webpPath = fullPath.slice(0, -ext.length) + '.webp';
    const inputBuf = fs.readFileSync(fullPath);

    await sharp(inputBuf)
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(webpPath);

    const afterBytes = fs.statSync(webpPath).size;
    fs.unlinkSync(fullPath);
    converted += 1;

    const relIn = path.relative(rootDir, fullPath).replace(/\\/g, '/');
    const relOut = path.relative(rootDir, webpPath).replace(/\\/g, '/');
    console.log(`Converted ${relIn} (${beforeBytes} B) -> ${relOut} (${afterBytes} B)`);
  }

  let copied = 0;
  const outRootExists = fs.existsSync(path.join(rootDir, 'out'));
  if (outRootExists) {
    for (const fullPath of walkFiles(srcImagesDir)) {
      const ext = path.extname(fullPath).toLowerCase();
      if (!EMIT_EXTS.has(ext)) continue;
      const rel = path.relative(srcImagesDir, fullPath);
      const dest = path.join(outImagesDir, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(fullPath, dest);
      copied += 1;
    }
  }

  console.log(`Image pipeline finished (converted: ${converted}, copied to out: ${copied}).`);
  return { converted, copied };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  optimizeAndCopyImages().catch((err) => {
    console.error('IMAGE OPTIMIZATION FAILED:', err);
    process.exit(1);
  });
}
