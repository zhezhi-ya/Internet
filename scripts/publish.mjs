import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcLessonsDir = path.join(rootDir, 'src', 'lessons');
const draftLessonsDir = path.join(rootDir, 'drafts', 'lessons');

function listDays(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .map((f) => f.match(/^day-(\d+)\.ts$/))
    .filter(Boolean)
    .map((m) => Number(m[1]))
    .sort((a, b) => a - b);
}

function writeLessonsIndex(days) {
  const imports = days
    .map((d) => {
      const pad = String(d).padStart(2, '0');
      return `import { day${pad}Lesson } from './day-${pad}';`;
    })
    .join('\n');
  const items = days.map((d) => `  day${String(d).padStart(2, '0')}Lesson,`).join('\n');

  const content = `import { LessonDeck } from '../types';
${imports}

export const PUBLISHED_LESSONS: LessonDeck[] = [
${items}
];

export function getLessonBySlug(slug: string): LessonDeck | undefined {
  return PUBLISHED_LESSONS.find((lesson) => lesson.slug === slug);
}
`;
  fs.writeFileSync(path.join(srcLessonsDir, 'index.ts'), content, 'utf8');
}

function resolveTargetDay() {
  const idx = process.argv.indexOf('--day');
  if (idx !== -1 && process.argv[idx + 1]) {
    const n = Number(process.argv[idx + 1]);
    if (!Number.isInteger(n) || n < 1) {
      throw new Error(`Invalid --day value: ${process.argv[idx + 1]}`);
    }
    return n;
  }

  // Check if there is already an uncommitted day-XX.ts in src/lessons/
  const uncommittedOut = execSync('git status --porcelain src/lessons/', {
    cwd: rootDir,
    encoding: 'utf8',
  });
  const dirtyMatch = uncommittedOut.match(/src\/lessons\/day-(\d+)\.ts/);
  if (dirtyMatch) {
    return Number(dirtyMatch[1]);
  }

  // Otherwise promote ONLY the single next prepared draft from drafts/lessons/
  const published = listDays(srcLessonsDir);
  const maxPub = published[published.length - 1] ?? 0;
  const nextDay = maxPub + 1;
  const nextPad = String(nextDay).padStart(2, '0');
  const draftFile = path.join(draftLessonsDir, `day-${nextPad}.ts`);
  if (fs.existsSync(draftFile)) {
    return nextDay;
  }

  return maxPub || 1;
}

function main() {
  const targetDay = resolveTargetDay();
  const dayPad = String(targetDay).padStart(2, '0');
  const srcLessonFile = path.join(srcLessonsDir, `day-${dayPad}.ts`);
  const draftLessonFile = path.join(draftLessonsDir, `day-${dayPad}.ts`);

  if (!fs.existsSync(srcLessonFile) && fs.existsSync(draftLessonFile)) {
    fs.copyFileSync(draftLessonFile, srcLessonFile);
    fs.unlinkSync(draftLessonFile);
    console.log(`Promoted single lesson draft -> src/lessons/day-${dayPad}.ts`);
  }

  const allPublishedDays = listDays(srcLessonsDir);
  writeLessonsIndex(allPublishedDays);

  execSync(`node scripts/prove-lesson.mjs --day ${targetDay}`, {
    cwd: rootDir,
    stdio: 'inherit',
  });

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
  console.log(
    `Published Day ${dayPad} ONLY -> GitHub Actions will update https://zhezhi-ya.github.io/Internet/`
  );
}

try {
  main();
} catch (err) {
  console.error('PUBLISH FAILED:', err.message ?? err);
  process.exit(1);
}
