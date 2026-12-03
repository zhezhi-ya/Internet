# AGENTS.md — 互联网指南工程协作规范

## 项目定位
面向全家人的每日图文互动 HTML PPT，构建后发布至 GitHub Pages（`https://zhezhi-ya.github.io/Internet/`），零外链加载确保国内秒开。

## 目录结构
- `src/content/syllabus.ts`：30 期递进课纲的唯一真源（每期均为独立知识点，不设阶段实战复盘）
- `src/components/slides/`：6 套通用纯图文幻灯片模板（不设自测题）
- `src/lessons/day-XX.ts`：已正式上线课程（在 `src/lessons/index.ts` 注册）；`drafts/lessons/day-XX.ts`：本地预制待发草稿（不入 Git，每次仅推送 1 期）
- `scripts/`：构建（`build.mjs`）、去味校验（`check-deslop.mjs`）、全量预览验收（`prove-all.mjs`）、单期验收（`prove-lesson.mjs`）、单期发布（`publish.mjs`）
- `DESIGN.md`：视觉、极简主页与文案红线；`docs/decisions-internet-guide.md`：架构决策记录

## 每日出稿与单期推送 SOP
1. 运行 `node scripts/status.mjs` 查看已上线期数与 `drafts/lessons/` 中下一期待发草稿 `Day XX`。
2. 若 `drafts/lessons/day-XX.ts` 已备好，直接读取该文件与 `reviews/day-XX/` 截图展示给用户审核；若不存在则按 `DESIGN.md` 新建并运行 `npm.cmd run prove:all`。
3. 严格遵守 `DESIGN.md`：标题必须简洁平实不做作（直接沿用 `syllabus.ts` 的干净短标题，不加营销号感叹或设问尾巴）、第 1 页为白底低密度封面（仅保留标题与本期小节，不用黑底）、正文直白讲事实不强行打比方、标题不写「点一点对比」等交互提示词、四档字号、零 Emoji、手机 `390x844` 单页不溢出。
4. **每次只上线一期**：收到用户确认后，执行 `npm.cmd run publish:approved`（自动将 `drafts/lessons/` 中单期草稿移入 `src/lessons/`，经真机校验后单独提交推送到 GitHub `main`），严禁一次性推送全部未发草稿。
6. 提交被钩子拒了，照报错拆文件再提交；写新函数、新规则前，先搜项目里有没有现成的。

## 强约束门禁表
| 规则 | 由什么拦住 |
|---|---|
| 禁用 Emoji、禁用渐变/紫蓝/毛玻璃、仅用 4 档字号、禁用 `vh`、零外部外链 | `scripts/check-deslop.mjs` + `.githooks/pre-commit` |
| 禁止场景自测题、禁止实战复盘与待更新预告、禁止触屏左右滑动换页 | `scripts/check-deslop.mjs` + `scripts/prove-lesson.mjs` |
| 位图必须转为 `<=150KB` 的 `.webp` 且配懒加载，禁止引用 `.png/.jpg` | `scripts/optimize-images.mjs` + `scripts/check-deslop.mjs` |
| 单文件体积不超过 5,000 token（20 KB） | `scripts/check-file-size.mjs` + `.githooks/pre-commit` |
| TypeScript 类型安全 | `scripts/check-deslop.mjs`（`tsc --noEmit`） |
| 手机 `390x844` / 桌面 `1280x800` 无溢出、交互可用、控制台零报错并附截图 | `scripts/prove-lesson.mjs` |
| 未经人工审核不得推送线上 | `scripts/publish.mjs` 仅在人工确认后手动触发 |
