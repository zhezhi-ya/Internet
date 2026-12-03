import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const syllabusText = fs.readFileSync(path.join(rootDir, 'src', 'content', 'syllabus.ts'), 'utf8');
const entries = [
  ...syllabusText.matchAll(
    /day:\s*(\d+),\s*slug:\s*'([^']+)',\s*stage:\s*'([^']+)',\s*title:\s*'([^']+)'/g
  ),
].map((m) => ({
  day: Number(m[1]),
  slug: m[2],
  stage: m[3],
  title: m[4],
}));

function listDaysInDir(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .map((f) => f.match(/^day-(\d+)\.ts$/))
    .filter(Boolean)
    .map((m) => Number(m[1]))
    .sort((a, b) => a - b);
}

const publishedDays = listDaysInDir(path.join(rootDir, 'src', 'lessons'));
const draftDays = listDaysInDir(path.join(rootDir, 'drafts', 'lessons')).filter(
  (d) => !publishedDays.includes(d)
);

const nextToPublishDay = (publishedDays[publishedDays.length - 1] ?? 0) + 1;
const nextEntry = entries.find((e) => e.day === nextToPublishDay);
const gitShort = execSync('git status --short', { cwd: rootDir, encoding: 'utf8' }).trim();

console.log(`线上已发布期数 (${publishedDays.length}/${entries.length}): ${publishedDays.map((d) => `Day ${String(d).padStart(2, '0')}`).join(', ') || '无'}`);
console.log(
  `本地已备好待发草稿 (${draftDays.length} 期): ${
    draftDays.length > 0
      ? `Day ${String(draftDays[0]).padStart(2, '0')} ~ Day ${String(draftDays[draftDays.length - 1]).padStart(2, '0')} (共 ${draftDays.length} 期)`
      : '无'
  }`
);
if (nextEntry) {
  const readyTag = draftDays.includes(nextEntry.day) || publishedDays.includes(nextEntry.day) ? '[本地草稿已就绪]' : '[待编写]';
  console.log(`下一次单期推送目标: Day ${String(nextEntry.day).padStart(2, '0')} - ${nextEntry.title} ${readyTag}`);
} else {
  console.log('全部 30 期均已正式发布上线！');
}
console.log(`Git 工作区未提交变动:\n${gitShort || '(工作区干净)'}`);
