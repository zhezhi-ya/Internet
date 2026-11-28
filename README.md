# 互联网通识图鉴

面向全家人的每日图文互动 HTML PPT，零外链静态构建，通过 GitHub Pages 提供访问：

- **线上访问地址**：`https://zhezhi-ya.github.io/Internet/`
- **设计规范与门禁**：见 [DESIGN.md](./DESIGN.md) 与 [AGENTS.md](./AGENTS.md)

## 目录结构

- `src/content/syllabus.ts`：30 期递进课纲
- `src/components/slides/`：7 套通用图文幻灯片组件
- `src/lessons/`：每期课程数据（`day-XX.ts`）
- `scripts/`：静态打包、WebP 压缩、去 AI 味校验、Playwright 真机验收与一键发布

## 常用命令（Windows PowerShell）

```powershell
npm.cmd run status           # 查看课程进度与未发布草稿
npm.cmd run optimize:images  # 将 assets/images 下位图转为 <=150KB WebP
npm.cmd run prove            # 打包 + 规范检查 + 手机/桌面真机截图验收
npm.cmd run publish:approved # 人工审核通过后提交并推送上线
```
