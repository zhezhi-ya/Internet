import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'out');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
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
  throw new Error('No Chrome/Edge executable found. Set CHROME_PATH to run Playwright verification.');
}

function getTargetDay() {
  const idx = process.argv.indexOf('--day');
  if (idx !== -1 && process.argv[idx + 1]) {
    const parsed = Number(process.argv[idx + 1]);
    if (!Number.isInteger(parsed) || parsed < 1) {
      throw new Error(`Invalid --day argument: ${process.argv[idx + 1]}`);
    }
    return parsed;
  }
  const lessonFiles = fs
    .readdirSync(path.join(rootDir, 'src', 'lessons'))
    .map((f) => f.match(/^day-(\d+)\.ts$/))
    .filter(Boolean)
    .map((m) => Number(m[1]))
    .sort((a, b) => a - b);

  if (lessonFiles.length === 0) {
    throw new Error('No day-XX.ts lesson files found in src/lessons/.');
  }
  return lessonFiles[lessonFiles.length - 1];
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = (req.url || '/').split('?')[0];
      const safeRel = reqUrl === '/' ? 'index.html' : reqUrl.replace(/^\/+/, '');
      const fullPath = path.join(outDir, safeRel);
      if (!fullPath.startsWith(outDir) || !fs.existsSync(fullPath)) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function assertNoOverflow(page, label, checkStageVertical = false) {
  const result = await page.evaluate((verifyVertical) => {
    const docEl = document.documentElement;
    const hOverflow = docEl.scrollWidth - docEl.clientWidth;
    let stageOverflow = 0;
    const stage = document.querySelector('[data-slide-stage="true"]');
    if (verifyVertical && stage) {
      stageOverflow = stage.scrollHeight - stage.clientHeight;
    }
    return { hOverflow, stageOverflow };
  }, checkStageVertical);

  if (result.hOverflow > 1) {
    throw new Error(`${label}: horizontal overflow detected (${result.hOverflow}px).`);
  }
  if (checkStageVertical && result.stageOverflow > 2) {
    throw new Error(
      `${label}: mobile slide content overflows stage height by ${result.stageOverflow}px. Tighten copy or vertical spacing.`
    );
  }
}

async function exerciseSlideInteractions(page, label) {
  const stage = page.locator('[data-slide-stage="true"]');
  const scenarioButtons = stage.locator('div.flex.flex-wrap > button');
  const scenarioCount = await scenarioButtons.count();
  if (scenarioCount >= 2) {
    for (let i = 1; i < scenarioCount; i += 1) {
      await scenarioButtons.nth(i).click();
      await assertNoOverflow(page, `${label} (scenario ${i + 1})`, true);
    }
    await scenarioButtons.nth(0).click();
  }
}

async function main() {
  const targetDay = getTargetDay();
  const dayPad = String(targetDay).padStart(2, '0');
  const slug = `day-${dayPad}`;
  const reviewDir = path.join(rootDir, 'reviews', slug);

  execSync('node scripts/build.mjs', { cwd: rootDir, stdio: 'inherit' });
  execSync('node scripts/check-deslop.mjs', { cwd: rootDir, stdio: 'inherit' });
  execSync('node scripts/check-file-size.mjs', { cwd: rootDir, stdio: 'inherit' });

  fs.mkdirSync(reviewDir, { recursive: true });
  const executablePath = findBrowserExecutable();
  const { server, url } = await startStaticServer();
  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox'],
  });

  const errors = [];
  const screenshots = [];

  try {
    // 1. Mobile portrait 390x844 full walkthrough
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const mPage = await mobileCtx.newPage();
    mPage.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`mobile console.error: ${msg.text()}`);
    });
    mPage.on('pageerror', (err) => errors.push(`mobile pageerror: ${err.message}`));

    await mPage.goto(url, { waitUntil: 'networkidle' });
    await mPage.getByRole('heading', { name: '互联网指南', exact: true }).waitFor({ state: 'visible' });
    await mPage.locator('[data-lesson-card]').first().waitFor({ state: 'visible' });
    const homeBodyText = await mPage.locator('body').innerText();
    for (const removedText of ['待更新', '给全家人的', '开始阅读']) {
      if (homeBodyText.includes(removedText)) {
        throw new Error(`Minimalist Home must not render "${removedText}".`);
      }
    }
    await assertNoOverflow(mPage, 'Home mobile');
    const homeShot = path.join(reviewDir, '00-home-mobile.png');
    await mPage.screenshot({ path: homeShot, fullPage: true });
    screenshots.push(homeShot);

    await mPage.goto(`${url}/#${slug}`, { waitUntil: 'networkidle' });
    const counterText = await mPage.locator('header span').last().textContent();
    const totalMatch = counterText?.match(/\/\s*(\d+)/);
    if (!totalMatch) throw new Error(`Unable to read slide counter text: ${counterText}`);
    const totalSlides = Number(totalMatch[1]);

    for (let s = 1; s <= totalSlides; s += 1) {
      const label = `${slug} slide ${s}/${totalSlides} mobile`;
      await assertNoOverflow(mPage, label, true);
      await exerciseSlideInteractions(mPage, label);

      const navBtn =
        s < totalSlides
          ? mPage.locator('footer').getByRole('button', { name: '下一页' })
          : mPage.locator('footer').getByRole('button', { name: '完成' });
      const box = await navBtn.boundingBox();
      if (!box || box.y + box.height > 845) {
        throw new Error(`${label}: bottom navigation button clipped outside 844px mobile viewport.`);
      }

      const slideShot = path.join(reviewDir, `slide-${String(s).padStart(2, '0')}-mobile.png`);
      await mPage.screenshot({ path: slideShot });
      screenshots.push(slideShot);

      if (s < totalSlides) {
        await navBtn.click();
      } else {
        await mPage.getByRole('button', { name: /标记已读/ }).click();
      }
    }

    await mPage.getByText('已读').first().waitFor({ state: 'visible', timeout: 3000 });
    await mobileCtx.close();

    // 2. Desktop 1280x800 check
    const desktopCtx = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 1,
    });
    const dPage = await desktopCtx.newPage();
    dPage.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`desktop console.error: ${msg.text()}`);
    });
    dPage.on('pageerror', (err) => errors.push(`desktop pageerror: ${err.message}`));

    await dPage.goto(url, { waitUntil: 'networkidle' });
    await dPage.getByRole('heading', { name: '互联网指南', exact: true }).waitFor({ state: 'visible' });
    await assertNoOverflow(dPage, 'Home desktop');
    const homeDeskShot = path.join(reviewDir, '00-home-desktop.png');
    await dPage.screenshot({ path: homeDeskShot });
    screenshots.push(homeDeskShot);

    await dPage.goto(`${url}/#${slug}`, { waitUntil: 'networkidle' });
    await assertNoOverflow(dPage, `${slug} slide 1 desktop`, true);
    const deskShot1 = path.join(reviewDir, 'slide-01-desktop.png');
    await dPage.screenshot({ path: deskShot1 });
    screenshots.push(deskShot1);

    await dPage.keyboard.press('ArrowRight');
    await dPage.keyboard.press('ArrowRight');
    await assertNoOverflow(dPage, `${slug} slide 3 desktop`, true);
    const deskShot3 = path.join(reviewDir, 'slide-03-desktop.png');
    await dPage.screenshot({ path: deskShot3 });
    screenshots.push(deskShot3);

    await desktopCtx.close();

    if (errors.length > 0) {
      throw new Error(`Runtime console/page errors detected:\n${errors.join('\n')}`);
    }

    console.log('');
    console.log('=== PROVE-IT REPORT ===');
    console.log(`做了什么：构建并在真实浏览器验收 ${slug} 全套 ${totalSlides} 页图文幻灯片（含交互、溢出与已读状态）。`);
    console.log(`测试：build + deslop + file-size + Playwright (390x844 & 1280x800) → 通过，失败 0`);
    console.log(`截图：${reviewDir}（共 ${screenshots.length} 张）`);
    console.log('没验证到的：无');
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error('PROVE FAILED:', err);
  process.exit(1);
});
