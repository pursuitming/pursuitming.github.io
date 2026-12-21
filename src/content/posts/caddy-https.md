---
title: Caddy 自动 HTTPS 上手指南
date: 2026-11-16
tags: [运维, 网络]
excerpt: 一条 docker compose up 自动签发续期证书，反代、gzip、SPA 路由回退一个 Caddyfile 全搞定。
read: 5
seed: 35
variant: ocean
---

以前配 HTTPS 要折腾 Nginx 配置、certbot、定时续期脚本，现在这些都可以交给 Caddy。

## 最简 Caddyfile

Caddy 最大的特点是：**你只需要写域名，证书它会自动申请和续期**。

```text
blog.example.com {
    root * /srv
    encode zstd gzip
    try_files {path} /index.html
    file_server
}
```

- `root * /srv`：指定静态文件目录；
- `encode zstd gzip`：自动压缩响应；
- `try_files {path} /index.html`：单页应用的路由回退，刷新 `/articles` 这类路径时不会 404；
- `file_server`：托管静态文件。

## 用环境变量切换本地与线上

同一份 Caddyfile 既可以在本地用 HTTP 跑，也可以在线上自动 HTTPS：

```text
{$SITE_ADDRESS::80} {
    root * /srv
    encode zstd gzip
    try_files {path} /index.html
    file_server
}
```

`SITE_ADDRESS` 不设置时默认监听 `:80`；线上部署时设为你的域名，Caddy 就会自动监听 443 并签发证书。

## docker-compose 编排

```yaml
services:
  blog:
    build: .
    restart: unless-stopped
    environment:
      SITE_ADDRESS: ${SITE_ADDRESS:-:80}
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - caddy_data:/data
      - caddy_config:/config

volumes:
  caddy_data:
  caddy_config:
```

**注意要持久化 `/data` 和 `/config` 卷**，证书和账户信息都存在这里，容器重建后不用重新签发，也能避免触发 Let's Encrypt 的频率限制。

## 上线前的检查清单

- 域名 A 记录已经解析到服务器公网 IP；
- 服务器安全组放行 80 和 443 端口；
- 在项目目录放一个 `.env`，写上 `SITE_ADDRESS=blog.example.com`；
- 执行 `docker compose up -d --build`，查看日志确认证书签发成功。
