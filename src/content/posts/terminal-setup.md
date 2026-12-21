---
title: 我的终端效率配置：从 zsh 到 Neovim
date: 2026-10-12
tags: [工具]
excerpt: 一套顺手的命令行工作流：主题、别名、fzf、懒加载插件管理，以及最常用的几组快捷键。
read: 5
seed: 58
variant: meadow
---

工欲善其事，必先利其器。这篇文章分享我目前在用的终端配置，不追求花哨，只保留每天真正用得上的东西。

## 终端与 Shell

Windows 上我用 Git Bash / WSL 搭配 Windows Terminal，字体选等宽且带编程连字的 JetBrains Mono，配色用柔和的暖色系，长时间看代码眼睛不容易累。

```bash
# ~/.bashrc 常用别名
alias ll='ls -lah'
alias gs='git status -sb'
alias gp='git push'
alias dcu='docker compose up -d --build'
alias dcl='docker compose logs -f --tail=100'
```

## fzf：模糊查找的万能入口

安装 fzf 之后，最常用的三个组合是：

- `Ctrl + R`：模糊搜索历史命令；
- `Ctrl + T`：模糊选择当前目录下的文件；
- `cd` 加 `**` 加 Tab：模糊补全路径。

用上之后再也没手敲过长路径。

## 编辑器：回归 Neovim

折腾了一圈 IDE 之后，我又回到了 Neovim。配合懒加载插件管理器，启动速度控制在 100ms 以内：

```lua
-- init.lua 中的核心快捷键
vim.keymap.set('n', '<leader>ff', '<cmd>Telescope find_files<cr>')
vim.keymap.set('n', '<leader>fg', '<cmd>Telescope live_grep<cr>')
vim.keymap.set('n', '<leader>e', '<cmd>Neotree toggle<cr>')
```

## 几条心得

1. **配置进 Git**：换电脑时 `git clone` 一下就能恢复整套环境；
2. **少即是多**：只留下每周至少用一次的插件；
3. **肌肉记忆优先**：快捷键统一用 `<leader>` 开头，不和默认键冲突。

工具是为人服务的，顺手比炫酷重要得多。
