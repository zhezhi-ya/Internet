# 互联网指南

面向全家人的每日图文互动 HTML PPT，零外链静态构建，通过 GitHub Pages 提供访问：

- **线上访问地址**：`https://zhezhi-ya.github.io/Internet/`
- **设计规范与门禁**：见 [DESIGN.md](./DESIGN.md) 与 [AGENTS.md](./AGENTS.md)

## 目录结构

- `src/content/syllabus.ts`：30 期递进课纲
- `src/components/slides/`：6 套通用纯图文幻灯片组件
- `src/lessons/`：每期课程数据（`day-XX.ts`）
- `scripts/`：静态打包、WebP 压缩、去 AI 味校验、Playwright 真机验收与一键发布

## 常用命令（Windows PowerShell）

```powershell
npm.cmd run status           # 查看已上线期数与本地预制草稿进度
npm.cmd run prove:all        # 批量校验全部 30 期并生成 reviews/preview-all/index.html 本地总览
npm.cmd run prove            # 校验当前已上线课程
npm.cmd run publish:approved # 仅将下一期单篇草稿转正、校验并推送至 GitHub 上线
```
