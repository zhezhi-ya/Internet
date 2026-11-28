import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { optimizeAndCopyImages } from './optimize-images.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'out');
const assetsDir = path.join(outDir, 'assets');
const srcCssPath = path.join(rootDir, 'src', 'styles', 'index.css');
const entryTsxPath = path.join(rootDir, 'src', 'main.tsx');
const tailwindConfigPath = path.join(rootDir, 'tailwind.config.cjs');

async function build() {
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(assetsDir, { recursive: true });

  const cssInput = fs.readFileSync(srcCssPath, 'utf8');
  const postcssResult = await postcss([
    tailwindcss(tailwindConfigPath),
    autoprefixer(),
  ]).process(cssInput, {
    from: srcCssPath,
    to: path.join(assetsDir, 'styles.css'),
  });
  fs.writeFileSync(path.join(assetsDir, 'styles.css'), postcssResult.css, 'utf8');

  await esbuild.build({
    entryPoints: [entryTsxPath],
    bundle: true,
    outfile: path.join(assetsDir, 'app.js'),
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    jsx: 'automatic',
    minify: true,
    sourcemap: false,
    define: {
      'process.env.NODE_ENV': '"production"',
    },
  });

  const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="16" fill="#0F172A"/>
  <rect x="14" y="18" width="36" height="28" rx="6" fill="#FFFFFF"/>
  <path d="M22 29h20M22 36h13" stroke="#0F172A" stroke-width="3.5" stroke-linecap="round"/>
</svg>
`;
  fs.writeFileSync(path.join(outDir, 'favicon.svg'), faviconSvg, 'utf8');

  const manifest = {
    name: '互联网通识图鉴',
    short_name: '互联网图鉴',
    description: '面向全家人的现代互联网图文互动 PPT',
    start_url: './',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#0f172a',
    icons: [
      {
        src: './favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
  fs.writeFileSync(
    path.join(outDir, 'manifest.webmanifest'),
    JSON.stringify(manifest, null, 2),
    'utf8'
  );

  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>互联网通识图鉴 — 给全家人的现代互联网入门指南</title>
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <link rel="manifest" href="./manifest.webmanifest" />
  <link rel="stylesheet" href="./assets/styles.css" />
</head>
<body class="bg-slate-50 text-slate-900 antialiased">
  <div id="root"></div>
  <script defer src="./assets/app.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  fs.writeFileSync(path.join(outDir, '.nojekyll'), '', 'utf8');
  await optimizeAndCopyImages();
  console.log('Build succeeded -> out/index.html, out/assets/styles.css, out/assets/app.js');
}

build().catch((err) => {
  console.error('BUILD FAILED:', err);
  process.exit(1);
});
