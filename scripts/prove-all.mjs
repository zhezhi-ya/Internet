import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const previewDir = path.join(rootDir, 'reviews', 'preview-all');
const previewAssetsDir = path.join(previewDir, 'assets');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
};

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No Chrome/Edge executable found.');
}

function collectAllLessons() {
  const map = new Map();
  const srcDir = path.join(rootDir, 'src', 'lessons');
  const draftDir = path.join(rootDir, 'drafts', 'lessons');

  for (const [dir, isPublished] of [
    [srcDir, true],
    [draftDir, false],
  ]) {
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      const m = f.match(/^day-(\d+)\.ts$/);
      if (!m) continue;
      const day = Number(m[1]);
      if (!map.has(day)) {
        const pad = String(day).padStart(2, '0');
        const relImport = './' + path.relative(rootDir, path.join(dir, f)).replace(/\\/g, '/').replace(/\.ts$/, '');
        map.set(day, { day, pad, slug: `day-${pad}`, relImport, isPublished });
      }
    }
  }
  return [...map.values()].sort((a, b) => a.day - b.day);
}

async function buildFullPreview(lessons) {
  execSync('node scripts/build.mjs', { cwd: rootDir, stdio: 'inherit' });
  execSync('node scripts/check-deslop.mjs', { cwd: rootDir, stdio: 'inherit' });
  execSync('node scripts/check-file-size.mjs', { cwd: rootDir, stdio: 'inherit' });

  fs.rmSync(previewDir, { recursive: true, force: true });
  fs.mkdirSync(previewAssetsDir, { recursive: true });
  fs.copyFileSync(
    path.join(rootDir, 'out', 'assets', 'styles.css'),
    path.join(previewAssetsDir, 'styles.css')
  );
  fs.copyFileSync(
    path.join(rootDir, 'out', 'favicon.svg'),
    path.join(previewDir, 'favicon.svg')
  );

  const tmpEntry = path.join(rootDir, '.tmp-preview-entry.tsx');
  const imports = lessons
    .map((l) => `import { day${l.pad}Lesson } from '${l.relImport}';`)
    .join('\n');
  const arrayItems = lessons.map((l) => `day${l.pad}Lesson`).join(', ');
  const publishedSetItems = lessons
    .filter((l) => l.isPublished)
    .map((l) => l.day)
    .join(', ');

  const entrySource = `import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CheckCircle2 } from 'lucide-react';
import { SlidePlayer } from './src/components/SlidePlayer';
import { LessonDeck } from './src/types';
${imports}

const ALL_LESSONS: LessonDeck[] = [${arrayItems}];
const PUBLISHED_DAYS = new Set<number>([${publishedSetItems}]);

function getSlug(): string | null {
  return window.location.hash.replace(/^#\\/?/, '').trim() || null;
}

const PreviewApp: React.FC = () => {
  const [slug, setSlug] = useState<string | null>(() => getSlug());
  const [readDays, setReadDays] = useState<number[]>([]);

  useEffect(() => {
    const onHash = () => setSlug(getSlug());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const active = slug ? ALL_LESSONS.find((l) => l.slug === slug) : undefined;
  if (active) {
    return (
      <SlidePlayer
        lesson={active}
        isRead={readDays.includes(active.day)}
        onMarkRead={(d) => setReadDays((prev) => (prev.includes(d) ? prev : [...prev, d]))}
        onExit={() => {
          window.location.hash = '';
          setSlug(null);
        }}
      />
    );
  }

  return (
    <div className="bg-slate-50 text-slate-900 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-5">
        <header className="flex items-baseline justify-between gap-3">
          <h1 className="text-2xl font-bold text-slate-900">互联网指南（本地全 30 期总览预览）</h1>
          <span className="text-xs font-mono text-slate-500">共 {ALL_LESSONS.length} 期</span>
        </header>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ALL_LESSONS.map((lesson) => {
            const isPub = PUBLISHED_DAYS.has(lesson.day);
            const isRead = readDays.includes(lesson.day);
            return (
              <button
                key={lesson.slug}
                type="button"
                data-lesson-card={lesson.slug}
                onClick={() => {
                  window.location.hash = lesson.slug;
                  setSlug(lesson.slug);
                }}
                className="text-left bg-white rounded-2xl border border-slate-200 p-4 hover:border-slate-400 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-slate-500">
                    第 {String(lesson.day).padStart(2, '0')} 期
                  </span>
                  <div className="flex items-center gap-1.5">
                    {isRead && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>已读</span>
                      </span>
                    )}
                    <span
                      className={
                        isPub
                          ? 'text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg'
                          : 'text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-lg'
                      }
                    >
                      {isPub ? '已上线' : '待推送'}
                    </span>
                  </div>
                </div>
                <div className="text-xl font-semibold text-slate-900 leading-snug mt-1 line-clamp-2">
                  {lesson.title}
                </div>
              </button>
            );
          })}
        </section>
      </div>
    </div>
  );
};

const rootEl = document.getElementById('root');
if (rootEl) createRoot(rootEl).render(<PreviewApp />);
`;

  fs.writeFileSync(tmpEntry, entrySource, 'utf8');
  try {
    await esbuild.build({
      entryPoints: [tmpEntry],
      bundle: true,
      outfile: path.join(previewAssetsDir, 'app.js'),
      format: 'iife',
      platform: 'browser',
      target: ['es2020'],
      jsx: 'automatic',
      minify: true,
      define: { 'process.env.NODE_ENV': '"production"' },
    });
  } finally {
    fs.rmSync(tmpEntry, { force: true });
  }

  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>互联网指南 — 本地全套审核预览</title>
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <link rel="stylesheet" href="./assets/styles.css" />
</head>
<body class="bg-slate-50 text-slate-900 antialiased">
  <div id="root"></div>
  <script defer src="./assets/app.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(previewDir, 'index.html'), html, 'utf8');
}

function startPreviewServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = (req.url || '/').split('?')[0];
      const safeRel = reqUrl === '/' ? 'index.html' : reqUrl.replace(/^\/+/, '');
      const fullPath = path.join(previewDir, safeRel);
      if (!fullPath.startsWith(previewDir) || !fs.existsSync(fullPath)) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, url: `http://127.0.0.1:${server.address().port}` });
    });
  });
}

async function checkOverflow(page, label) {
  const res = await page.evaluate(() => {
    const docEl = document.documentElement;
    const hOverflow = docEl.scrollWidth - docEl.clientWidth;
    const stage = document.querySelector('[data-slide-stage="true"]');
    const stageOverflow = stage ? stage.scrollHeight - stage.clientHeight : 0;
    return { hOverflow, stageOverflow };
  });
  if (res.hOverflow > 1) {
    return `${label}: horizontal overflow (${res.hOverflow}px)`;
  }
  if (res.stageOverflow > 2) {
    return `${label}: mobile stage vertical overflow (${res.stageOverflow}px)`;
  }
  return null;
}

async function main() {
  const lessons = collectAllLessons();
  if (lessons.length === 0) throw new Error('No lessons found.');

  await buildFullPreview(lessons);

  const fromIdx = process.argv.indexOf('--from');
  const fromDay = fromIdx !== -1 ? Number(process.argv[fromIdx + 1]) : 1;
  const targets = lessons.filter((l) => l.day >= fromDay);

  const executablePath = findBrowserExecutable();
  const { server, url } = await startPreviewServer();
  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox'],
  });

  const failures = [];
  const runtimeErrors = [];

  try {
    const mCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const mPage = await mCtx.newPage();
    mPage.on('console', (msg) => {
      if (msg.type() === 'error') runtimeErrors.push(`console.error: ${msg.text()}`);
    });
    mPage.on('pageerror', (err) => runtimeErrors.push(`pageerror: ${err.message}`));

    await mPage.goto(url, { waitUntil: 'networkidle' });
    await mPage.screenshot({
      path: path.join(previewDir, '00-home-all-mobile.png'),
      fullPage: true,
    });

    for (const item of targets) {
      await mPage.goto(`${url}/#${item.slug}`, { waitUntil: 'networkidle' });
      const counterText = await mPage.locator('header span').last().textContent();
      const totalMatch = counterText?.match(/\/\s*(\d+)/);
      const totalSlides = totalMatch ? Number(totalMatch[1]) : 0;
      if (totalSlides < 5 || totalSlides > 6) {
        failures.push(`${item.slug}: unexpected slide count ${totalSlides} (expected 5-6)`);
      }

      const dayReviewDir = path.join(rootDir, 'reviews', item.slug);
      fs.mkdirSync(dayReviewDir, { recursive: true });

      for (let s = 1; s <= totalSlides; s += 1) {
        const label = `${item.slug} slide ${s}/${totalSlides}`;
        const err = await checkOverflow(mPage, label);
        if (err) failures.push(err);

        const stage = mPage.locator('[data-slide-stage="true"]');
        const tabBtns = stage.locator('div.flex.flex-wrap > button');
        const tabCount = await tabBtns.count();
        if (tabCount >= 2) {
          for (let t = 1; t < tabCount; t += 1) {
            await tabBtns.nth(t).click();
            const tabErr = await checkOverflow(mPage, `${label} tab ${t + 1}`);
            if (tabErr) failures.push(tabErr);
          }
          await tabBtns.nth(0).click();
        }

        if (item.day === 6 || s === 1 || s === 2) {
          await mPage.screenshot({
            path: path.join(dayReviewDir, `slide-0${s}-mobile.png`),
          });
        }

        if (s < totalSlides) {
          await mPage.locator('footer').getByRole('button', { name: '下一页' }).click();
        }
      }
    }

    await mCtx.close();

    // Desktop overview screenshot
    const dCtx = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: 1,
    });
    const dPage = await dCtx.newPage();
    await dPage.goto(url, { waitUntil: 'networkidle' });
    await dPage.screenshot({
      path: path.join(previewDir, '00-home-all-desktop.png'),
      fullPage: true,
    });
    await dCtx.close();

    if (runtimeErrors.length > 0) {
      failures.push(...runtimeErrors);
    }

    if (failures.length > 0) {
      console.error('BATCH PROVE FAILURES:');
      for (const f of failures) console.error(`  - ${f}`);
      process.exit(1);
    }

    console.log(
      `ALL ${targets.length} LESSONS VERIFIED CLEANLY IN CHROME (0 overflow, 0 errors)!`
    );
    console.log(`Standalone 30-lesson preview ready -> ${path.join(previewDir, 'index.html')}`);
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error('PROVE-ALL FAILED:', err);
  process.exit(1);
});
