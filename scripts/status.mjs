import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const syllabusText = fs.readFileSync(path.join(rootDir, 'src', 'content', 'syllabus.ts'), 'utf8');
const lessonsIndexText = fs.readFileSync(path.join(rootDir, 'src', 'lessons', 'index.ts'), 'utf8');

const entries = [...syllabusText.matchAll(/day:\s*(\d+),\s*slug:\s*'([^']+)',\s*stage:\s*'([^']+)',\s*title:\s*'([^']+)'/g)].map(
  (m) => ({
    day: Number(m[1]),
    slug: m[2],
    stage: m[3],
    title: m[4],
  })
);

const lessonFiles = fs
  .readdirSync(path.join(rootDir, 'src', 'lessons'))
  .map((f) => f.match(/^day-(\d+)\.ts$/))
  .filter(Boolean)
  .map((m) => Number(m[1]))
  .sort((a, b) => a - b);

const unregistered = lessonFiles.filter(
  (d) => !lessonsIndexText.includes(`day${String(d).padStart(2, '0')}Lesson`)
);

const nextPending = entries.find((e) => !lessonFiles.includes(e.day));
const gitShort = execSync('git status --short', { cwd: rootDir, encoding: 'utf8' }).trim();

console.log(`已创建课程数: ${lessonFiles.length} / ${entries.length}`);
console.log(`已创建期数: ${lessonFiles.map((d) => `Day ${String(d).padStart(2, '0')}`).join(', ') || '无'}`);
if (unregistered.length > 0) {
  console.log(`警告 - 尚未在 src/lessons/index.ts 注册: ${unregistered.join(', ')}`);
}
if (nextPending) {
  console.log(`下一期待生成: Day ${String(nextPending.day).padStart(2, '0')} (${nextPending.slug}) - ${nextPending.title}`);
} else {
  console.log('全部 30 期课纲已完成！');
}
console.log(`工作区未提交变动:\n${gitShort || '(工作区干净)'}`);
