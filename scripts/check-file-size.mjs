import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const MAX_BYTES = 20480; // ~5,000 tokens (bytes / 4)
const CHECK_EXTS = new Set(['.ts', '.tsx', '.css', '.mjs', '.js', '.md', '.json', '.yml', '.yaml', '.cjs']);
const SKIP_DIRS = new Set(['node_modules', 'out', 'reviews', '.git']);
const SKIP_FILES = new Set(['package-lock.json']);

function getStagedFiles() {
  const out = execSync('git diff --cached --name-only --diff-filter=ACM', {
    cwd: rootDir,
    encoding: 'utf8',
  });
  return out
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function walkWorkspace(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkWorkspace(full, list);
    } else {
      list.push(path.relative(rootDir, full));
    }
  }
  return list;
}

const stagedOnly = process.argv.includes('--staged');
const targets = stagedOnly ? getStagedFiles() : walkWorkspace(rootDir);

const violations = [];
let checkedCount = 0;

for (const rel of targets) {
  const norm = rel.replace(/\\/g, '/');
  const base = path.basename(norm);
  if (SKIP_FILES.has(base)) continue;
  if (norm.startsWith('out/') || norm.startsWith('reviews/') || norm.startsWith('node_modules/')) {
    continue;
  }
  const ext = path.extname(base).toLowerCase();
  if (!CHECK_EXTS.has(ext)) continue;

  const full = path.join(rootDir, rel);
  if (!fs.existsSync(full)) continue;
  const size = fs.statSync(full).size;
  checkedCount += 1;
  if (size > MAX_BYTES) {
    const tokens = Math.round(size / 4);
    violations.push({ rel: norm, size, tokens });
  }
}

if (violations.length > 0) {
  console.error('FILE SIZE GATE FAILED (> 5,000 tokens / 20 KB):');
  for (const v of violations) {
    console.error(
      `  - ${v.rel}: ${v.size} bytes (~${v.tokens} tokens). Please split this file by responsibility before committing.`
    );
  }
  process.exit(1);
}

console.log(`File size check passed (${checkedCount} files checked, all <= ${MAX_BYTES} bytes).`);
