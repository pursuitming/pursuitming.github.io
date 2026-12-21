---
title: Docker 多阶段构建：把静态站镜像压到 20MB
date: 2026-11-28
tags: [运维, Docker]
excerpt: 用 node 构建、caddy 托管的双阶段 Dockerfile，配合 gzip 与缓存头，让博客镜像又小又快。
read: 6
seed: 23
variant: ocean
---

静态博客的部署其实可以极其简单：构建产物是一堆 HTML、CSS、JS 和字体，运行期根本不需要 Node.js。所以镜像里只需要一个静态服务器。

## 为什么用多阶段构建

如果直接把整个项目和 `node_modules` 塞进镜像，体积轻松上百 MB，而且把源码和依赖都带上了生产环境。多阶段构建的思路是：

- **build 阶段**：用 Node 镜像安装依赖并执行 `npm run build`；
- **运行阶段**：只把 `dist` 目录拷进一个极小的 Caddy 镜像。

```dockerfile
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM caddy:2-alpine
COPY --from=build /app/dist /srv
COPY Caddyfile /etc/caddy/Caddyfile
```

最终镜像只有 Caddy 本体加上几 MB 的静态文件，通常在 50MB 上下，拉取和启动都非常快。

## 利用层缓存加速构建

注意 `COPY package*.json` 和 `npm ci` 要放在 `COPY . .` 之前。这样只要依赖没变，修改文章重新构建时，依赖安装这一层会直接命中缓存，构建时间从一分钟缩短到几秒。

## 配合 .dockerignore

把 `node_modules`、`dist`、`.git`、截图等无关文件排除掉，避免把本机文件一股脑塞进构建上下文：

```text
node_modules
dist
.git
*.png
```

## 缓存头也很重要

带 hash 的静态资源可以设置长期强缓存，而 `index.html` 必须每次校验，否则用户会一直看到旧版本：

```text
@assets path /assets/*
header @assets Cache-Control "public, max-age=31536000, immutable"
```

这样改完文章重新部署，老访客刷新一下就能立即看到新内容，而 JS、CSS 和字体依然走缓存。
