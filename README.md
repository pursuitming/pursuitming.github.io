# PursuitM 的博客 | PIXELBLOG

Vue 3 + Vite 的像素风个人博客：四套主题（草地 / 海洋 / 日落 / 夜晚）、PWA、站内搜索、纯前端工具集，Docker + Caddy 一键部署。

## 本地开发

```bash
npm install
npm run dev        # 开发预览
npm run build      # 生产构建，输出到 dist/
npm run preview    # 预览构建产物
```

## 写文章

### 方式一：本地写作台（推荐）

运行 `npm run dev` 后打开 `http://localhost:5173/studio`，可新建 / 编辑 / 删除文章，左侧填信息、右侧 Markdown 实时预览，`Ctrl+S` 保存后直接生成 md 文件，站点自动热更新。
写作台依赖 Vite 开发服务器的本地接口（`vite-plugin-studio.js`），仅在开发模式可用；线上构建是纯静态站点，不包含写入接口。

### 方式二：直接写 Markdown 文件

在 `src/content/posts/` 下新建 `your-slug.md`，文件名即文章 URL（`/article/your-slug`）：

```md
---
title: 文章标题
date: 2026-12-18
tags: [前端, 像素风]
excerpt: 列表页与首页展示的摘要。
read: 5
seed: 12          # 可选：封面像素画种子，不填自动生成
variant: meadow   # 可选：封面配色 meadow / ocean / sunset / night
---

正文使用 Markdown 编写，支持代码高亮、表格、引用、目录自动生成。
```

站点名称、作者信息、项目、友链、技能与时间线在 `src/data/site.js` 中修改。

## GitHub Pages 部署

想要 `https://<用户名>.github.io/` 后缀的免费静态托管，用这个方式：

1. 在 GitHub 建一个 **Public** 仓库，名字为 `<你的用户名>.github.io`（例如用户名 `abc` 就建 `abc.github.io`，地址即 `https://abc.github.io/`）；
2. 本地关联并推送（分支为 `main`）：
   ```bash
   git remote add origin https://github.com/<你的用户名>/<你的用户名>.github.io.git
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**；
4. 等待 Actions 里的 `Deploy to GitHub Pages` 跑完，访问 `https://<你的用户名>.github.io/`。

`.github/workflows/deploy.yml` 会在每次 push 后自动构建并发布 `dist/`；同时把 `index.html` 复制为 `404.html`，保证 `/article/xxx` 这类深链接能直接打开。GitHub Pages 自动提供 HTTPS，PWA 和离线缓存也能正常工作。仓库若是其他名字（项目站点），访问路径会带子路径，需要额外配置构建 `base` 和路由 base。

## Docker 部署

线上部署（自动 HTTPS）：

```bash
cp .env.example .env
# 编辑 .env，把 SITE_ADDRESS 改成你的域名，例如 blog.example.com
docker compose up -d --build
```

- 域名 A 记录需提前解析到服务器公网 IP，安全组 / 防火墙放行 80、443 端口
- Caddy 会自动申请并续期证书，数据持久化在 `caddy_data` / `caddy_config` 卷中
- 本地测试（仅 HTTP，80 端口）：不创建 `.env` 直接 `docker compose up -d --build`

更新博客：

```bash
git pull            # 或直接改 Markdown / 代码
docker compose up -d --build
```

## 目录结构

```
src/
  components/        导航、搜索、文章卡片、工具集组件
  content/posts/     Markdown 文章
  data/site.js       站点与个人信息配置
  router/            路由
  styles/            主题变量与页面样式
  utils/             像素画生成、Markdown 渲染、主题等
  views/             页面
public/
  fonts/             本地化像素字体与正文字体
  icons/             PWA 图标
Dockerfile / Caddyfile / docker-compose.yml
```
