# 个人简历

使用 VitePress 编写的个人简历站点，基于默认主题扩展了首页版式。

在线访问地址：https://resume.chende.top/

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `index.md` | 首页正文：教学与课程建设、研究与技术方向、代表项目、竞赛指导、联系方式 |
| `.vitepress/config.mts` | 站点标题、描述和顶部导航 |
| `.vitepress/theme/index.ts` | 主题入口，在默认主题上注入顶部简介区 |
| `.vitepress/theme/ResumeIntro.vue` | 顶部简介区组件：姓名、职务、简介、头像和简历速览 |
| `.vitepress/theme/resume.css` | 首页版式与配色样式 |
| `assets/` | 页面用到的图片 |
| `.github/workflows/deploy-pages.yml` | GitHub Pages 自动部署工作流 |

## 本地预览

建议使用 Node.js 22 或更新版本。在仓库根目录运行以下命令，打开终端显示的本地地址。

```bash
npm ci
npm run dev
```

## 构建

```bash
npm run build
npm run preview
```

静态产物在 `.vitepress/dist/`。

## 部署

站点通过 GitHub Pages 发布，由 `.github/workflows/deploy-pages.yml` 自动完成。每次推送到 `main` 分支都会触发，流程是安装依赖、构建并发布到 GitHub Pages，也可以在 Actions 页面手动触发。

部署要求仓库的 Pages 来源设置为 GitHub Actions。使用自定义域名时，在 Pages 设置中填写域名，工作流会自动读取对应的站点路径。

## 修改内容

- **课程、项目、竞赛和联系方式**：编辑 `index.md`。各栏目放在 `<section class="resume-section">` 里，每条内容用 `<article class="resume-card">` 或 `<div class="resume-card">` 包裹，课程信息用 `<ul class="resume-meta">` 列出。
- **顶部简介、头像和简历速览**：编辑 `ResumeIntro.vue`。速览中的课程数、学时和获奖数是写死的数值，修改 `index.md` 内容后要同步更新。
- **导航和站点信息**：编辑 `.vitepress/config.mts`。导航链接的锚点要和 `index.md` 中的二级标题保持一致。
- **版式和配色**：编辑 `resume.css`。`index.md` 开头的 `pageClass: resume-page` 是这些样式生效的前提，不要删除。
