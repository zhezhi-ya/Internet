# AGENTS.md — 互联网通识图鉴工程协作规范

## 项目定位
面向全家人的每日图文互动 HTML PPT，构建后发布至 GitHub Pages（`https://zhezhi-ya.github.io/Internet/`），零外链加载确保国内秒开。

## 目录结构
- `src/content/syllabus.ts`：30 期递进课纲的唯一真源
- `src/components/slides/`：7 套通用图文幻灯片模板
- `src/lessons/day-XX.ts`：单期课程数据文件（必须在 `src/lessons/index.ts` 注册）
- `scripts/`：构建（`build.mjs`）、去味校验（`check-deslop.mjs`）、大小钩子（`check-file-size.mjs`）、真机截图验收（`prove-lesson.mjs`）
- `DESIGN.md`：视觉与文案红线；`docs/decisions-internet-guide.md`：架构决策记录

## 每日 AI 自动出稿 SOP
1. 运行 `node scripts/status.mjs` 检查进度与工作区状态；若存在未提交/未发布的草稿，停止出新稿并提醒人工审核。
2. 读取 `src/content/syllabus.ts` 确定下一期未发布主题，新建 `src/lessons/day-XX.ts`（必须控制在 20 KB 以内）并导出注册到 `src/lessons/index.ts`；若新增截图位图，先放入 `assets/images/` 并执行 `npm.cmd run optimize:images` 转为 `.webp`。
3. 严格遵守 `DESIGN.md` 的 4 档字号、零 Emoji、现代白话语气与一屏内容精简原则（手机 `390x844` 单页不裁切、不滚动溢出）。
4. 运行 `npm.cmd run prove`（Windows）或 `npm run prove`（Linux），确认构建、静态扫描、TypeScript 与 Playwright 真机截图全部通过。
5. 将 `reviews/day-XX/` 下生成的手机竖屏截图呈现给用户审核；**严禁在用户明确回复确认前执行 `git push` 或 `publish:approved`**。
6. 提交被钩子拒了，照报错拆文件再提交；写新函数、新规则前，先搜项目里有没有现成的。

## 强约束门禁表
| 规则 | 由什么拦住 |
|---|---|
| 禁用 Emoji、禁用渐变/紫蓝/毛玻璃、仅用 4 档字号、禁用 `vh`、零外部外链 | `scripts/check-deslop.mjs` + `.githooks/pre-commit` |
| 位图必须转为 `<=150KB` 的 `.webp` 且配懒加载，禁止引用 `.png/.jpg` | `scripts/optimize-images.mjs` + `scripts/check-deslop.mjs` |
| 单文件体积不超过 5,000 token（20 KB） | `scripts/check-file-size.mjs` + `.githooks/pre-commit` |
| TypeScript 类型安全 | `scripts/check-deslop.mjs`（`tsc --noEmit`） |
| 手机 `390x844` / 桌面 `1280x800` 无溢出、交互可用、控制台零报错并附截图 | `scripts/prove-lesson.mjs` |
| 未经人工审核不得推送线上 | `scripts/publish.mjs` 仅在人工确认后手动触发 |
