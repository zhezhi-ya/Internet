import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function walkFiles(dir, extFilter, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, extFilter, list);
    else if (extFilter(entry.name)) list.push(full);
  }
  return list;
}

const MAX_WEBP_BYTES = 153600; // 150 KB per WebP image

function checkImageAssets(dir) {
  if (!fs.existsSync(dir)) return;
  for (const full of walkFiles(dir, () => true)) {
    const rel = path.relative(rootDir, full).replace(/\\/g, '/');
    const ext = path.extname(full).toLowerCase();
    if (['.png', '.jpg', '.jpeg', '.gif', '.bmp'].includes(ext)) {
      throw new Error(
        `Unconverted raster image "${rel}" found. Run "npm run optimize:images" to convert to .webp.`
      );
    }
    if (ext === '.webp') {
      const size = fs.statSync(full).size;
      if (size > MAX_WEBP_BYTES) {
        throw new Error(
          `WebP image "${rel}" is ${size} bytes (exceeds ${MAX_WEBP_BYTES} bytes / 150 KB). Reduce resolution or quality.`
        );
      }
    }
  }
}

function main() {
  const designPath = path.join(rootDir, 'DESIGN.md');
  if (!fs.existsSync(designPath)) {
    throw new Error(`Missing DESIGN.md at ${designPath}`);
  }

  const agentsPath = path.join(rootDir, 'AGENTS.md');
  if (!fs.existsSync(agentsPath)) {
    throw new Error(`Missing AGENTS.md at ${agentsPath}`);
  }
  const agentsLines = fs.readFileSync(agentsPath, 'utf8').split(/\r?\n/).length;
  if (agentsLines > 100) {
    throw new Error(`AGENTS.md has ${agentsLines} lines (must be <= 100 lines per tidy rule).`);
  }

  const deletedQuizSlide = path.join(rootDir, 'src', 'components', 'slides', 'QuizSlide.tsx');
  if (fs.existsSync(deletedQuizSlide)) {
    throw new Error('src/components/slides/QuizSlide.tsx must remain deleted.');
  }

  const coverSrc = fs.readFileSync(
    path.join(rootDir, 'src', 'components', 'slides', 'CoverSlide.tsx'),
    'utf8'
  );
  if (/\bbg-(?:slate-900|slate-950|black)\b/.test(coverSrc)) {
    throw new Error('CoverSlide.tsx must use a light/white card, never a dark background.');
  }

  const allowedFontSizes = new Set(['text-xs', 'text-base', 'text-xl', 'text-2xl']);
  const emojiRegex = /[\u2600-\u27BF\u{1F300}-\u{1FAFF}❌✅⚠⚡★☆➔✕✓➤]/u;
  const slopTokens = [
    'bg-gradient-',
    'backdrop-blur',
    'hover:scale-',
    'Sparkles',
    'ArrowUpRight',
    '小红花',
    '养老钱',
    '爸妈专享',
    '顺口溜',
    '老花镜',
    '场景自测',
    '实战复盘',
    '待更新',
    '点击进入幻灯片',
    '点一点对比',
    '点击按钮切换',
    '点击右侧场景切换',
    '生活类比',
    '图文互动卡',
    '动手试一试',
    'onTouchStart',
    'onTouchEnd',
    'onTouchMove',
  ];

  const srcFiles = walkFiles(path.join(rootDir, 'src'), (name) => /\.(tsx?|css)$/.test(name));
  const draftFiles = walkFiles(path.join(rootDir, 'drafts'), (name) => /\.(tsx?|css)$/.test(name));
  const files = [...srcFiles, ...draftFiles];
  const rasterRefRegex =
    /(?:['"`]|url\()\s*(?:\.\.?\/|\/|assets\/|images\/|https?:\/\/)[^'"`)]*\.(?:png|jpe?g|gif|bmp)(?:[?#][^'"`)]*)?(?:['"`]|\))/i;
  for (const full of files) {
    const rel = path.relative(rootDir, full).replace(/\\/g, '/');
    const text = fs.readFileSync(full, 'utf8');

    const rasterMatch = text.match(rasterRefRegex);
    if (rasterMatch) {
      throw new Error(
        `Forbidden non-WebP raster image reference in ${rel}: ${rasterMatch[0]}. Place image in assets/images/ and run npm run optimize:images to convert to .webp.`
      );
    }

    if (emojiRegex.test(text)) {
      throw new Error(`Forbidden emoji/dingbat glyph found in ${rel}. Use lucide-react icons instead.`);
    }

    if (/\b\d+vh\b|\[[^\]]*vh\]|\b(?:min-h|h)-screen\b/i.test(text)) {
      throw new Error(`Forbidden vh unit or *-screen class found in ${rel}. Use fixed inset-0 or normal block flow.`);
    }

    for (const token of slopTokens) {
      if (text.includes(token)) {
        throw new Error(`Forbidden slop token "${token}" found in ${rel}.`);
      }
    }

    const purpleMatch = text.match(
      /\b(?:bg|text|border|ring|from|via|to|accent|hover:bg|hover:border)-(?:indigo|purple|violet|fuchsia)-\d+\b/
    );
    if (purpleMatch) {
      throw new Error(`Forbidden decorative purple/indigo class "${purpleMatch[0]}" found in ${rel}.`);
    }

    if (full.endsWith('.tsx')) {
      for (const fm of text.matchAll(
        /(?:\btext-(?:xs|sm|base|lg|xl|2xl|3xl|4xl|5xl)\b|\btext-\[\d+[^\]]*\])/g
      )) {
        if (!allowedFontSizes.has(fm[0])) {
          throw new Error(
            `De-slop font-size violation "${fm[0]}" in ${rel}. Allowed sizes: text-xs, text-base, text-xl, text-2xl.`
          );
        }
      }

      const classRegex = /className\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*`([^`]*)`\s*\})/g;
      for (const cm of text.matchAll(classRegex)) {
        const cls = cm[1] ?? cm[2] ?? cm[3] ?? '';
        if (/\bgrid\b/.test(cls) && /(?:^|\s)(?:sm|md|lg|xl):grid-cols-/.test(cls)) {
          if (!/(?:^|\s|['"])grid-cols-\d+/.test(cls)) {
            throw new Error(`Responsive grid missing base grid-cols-* class in ${rel}: "${cls}"`);
          }
        }
      }
    }
  }

  const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  execSync(`${npxCmd} tsc --noEmit`, { cwd: rootDir, stdio: 'inherit' });

  if (draftFiles.length > 0) {
    const tmpTsconfig = path.join(rootDir, '.tmp-tsconfig.drafts.json');
    fs.writeFileSync(
      tmpTsconfig,
      JSON.stringify(
        {
          extends: './tsconfig.json',
          include: ['src', 'drafts'],
        },
        null,
        2
      ),
      'utf8'
    );
    try {
      execSync(`${npxCmd} tsc -p .tmp-tsconfig.drafts.json --noEmit`, {
        cwd: rootDir,
        stdio: 'inherit',
      });
    } finally {
      fs.rmSync(tmpTsconfig, { force: true });
    }
  }

  const outHtmlPath = path.join(rootDir, 'out', 'index.html');
  const outCssPath = path.join(rootDir, 'out', 'assets', 'styles.css');
  const outJsPath = path.join(rootDir, 'out', 'assets', 'app.js');

  if (fs.existsSync(outHtmlPath)) {
    const outHtml = fs.readFileSync(outHtmlPath, 'utf8');
    if (/https?:\/\//i.test(outHtml)) {
      throw new Error('out/index.html must not reference external http(s) URLs.');
    }
  }
  if (fs.existsSync(outCssPath)) {
    const outCssNoComments = fs
      .readFileSync(outCssPath, 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '');
    if (/https?:\/\//i.test(outCssNoComments)) {
      throw new Error('out/assets/styles.css must not load external fonts or URLs.');
    }
  }
  if (fs.existsSync(outJsPath)) {
    const outJs = fs.readFileSync(outJsPath, 'utf8');
    const badExternal = outJs.match(
      /https?:\/\/[^\s"'`]+(?:\.(?:png|jpg|jpeg|svg|webp|woff2?|ttf|css|js)|fonts\.googleapis|cdn\.)/gi
    );
    if (badExternal && badExternal.length > 0) {
      throw new Error(`External asset URLs found in bundle: ${badExternal.slice(0, 3).join(', ')}`);
    }
  }

  checkImageAssets(path.join(rootDir, 'assets', 'images'));
  checkImageAssets(path.join(rootDir, 'out', 'assets', 'images'));

  console.log(`de-slop & TypeScript check passed (${files.length} source files checked).`);
}

try {
  main();
} catch (err) {
  console.error('DE-SLOP CHECK FAILED:', err.message ?? err);
  process.exit(1);
}
