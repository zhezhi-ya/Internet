import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function main() {
  execSync('node scripts/prove-lesson.mjs', { cwd: rootDir, stdio: 'inherit' });

  const lessonFiles = fs
    .readdirSync(path.join(rootDir, 'src', 'lessons'))
    .map((f) => f.match(/^day-(\d+)\.ts$/))
    .filter(Boolean)
    .map((m) => Number(m[1]))
    .sort((a, b) => a - b);
  const latestDay = lessonFiles[lessonFiles.length - 1] ?? 1;
  const dayPad = String(latestDay).padStart(2, '0');

  execSync('git add -A', { cwd: rootDir, stdio: 'inherit' });
  const hasChanges = (() => {
    try {
      execSync('git diff --cached --quiet', { cwd: rootDir });
      return false;
    } catch {
      return true;
    }
  })();

  if (hasChanges) {
    execSync(`git commit -m "feat(lesson): publish verified day ${dayPad}"`, {
      cwd: rootDir,
      stdio: 'inherit',
    });
  } else {
    console.log('No uncommitted changes; pushing current main branch.');
  }

  execSync('git push -u origin main', { cwd: rootDir, stdio: 'inherit' });
  console.log('Published to origin/main -> GitHub Actions will update https://zhezhi-ya.github.io/Internet/');
}

try {
  main();
} catch (err) {
  console.error('PUBLISH FAILED:', err.message ?? err);
  process.exit(1);
}
