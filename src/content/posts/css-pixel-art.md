---
title: CSS 也能画像素画：box-shadow 与 SVG 的取舍
date: 2026-10-30
tags: [设计, 像素风]
excerpt: 对比 box-shadow、内联 SVG 和 Canvas 三种像素画实现方式，聊聊它们在清晰度与体积上的表现。
read: 7
seed: 47
variant: sunset
---

想在网页里放一张像素风插画，其实不一定需要图片文件。常见有三种纯代码方案，各有适合的场景。

## 方案一：box-shadow 画像素

原理是把一个 1px 的元素通过几十上百个 `box-shadow` 偏移复制出整个图案：

```css
.pixel-heart {
  width: 4px;
  height: 4px;
  background: transparent;
  box-shadow:
    4px 0 #e05a5a, 8px 0 #e05a5a, 20px 0 #e05a5a, 24px 0 #e05a5a,
    0 4px #e05a5a, 4px 4px #e05a5a, 8px 4px #e05a5a, 12px 4px #e05a5a,
    16px 4px #e05a5a, 20px 4px #e05a5a, 24px 4px #e05a5a, 28px 4px #e05a5a;
}
```

**优点**：零额外标签，纯 CSS 动画方便。**缺点**：每个像素都是一条 shadow，稍大一点的图案 CSS 体积暴涨，且不容易加交互。

## 方案二：内联 SVG 方块

这是我最终选择的方案：把每个像素渲染成一个 `<rect>`，再用 `shape-rendering="crispEdges"` 保证锐利边缘。

```js
function icon(name, size = 16) {
  const rows = ICONS[name]
  let rects = ''
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === '#') rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`
    }
  })
  return `<svg viewBox="0 0 8 8">${rects}</svg>`
}
```

**优点**：体积小、可用 CSS 改颜色（`fill="currentColor"`）、支持任意缩放、方便用脚本按种子批量生成。**缺点**：节点数量较多的像素画会增加一点 DOM。

## 方案三：Canvas

Canvas 适合像素游戏、逐帧动画这类需要高频重绘的场景。对于博客里的静态插画来说，它反而需要额外处理高分屏缩放，否则容易模糊。

## 我的取舍

| 场景 | 推荐方案 |
| --- | --- |
| 小图标、简单装饰 | 内联 SVG |
| 复杂插画、程序化生成 | 内联 SVG + 脚本生成 |
| 需要频繁动画或交互 | Canvas |

结论是：**博客里的像素画，内联 SVG 的性价比最高**。既保持了像素的颗粒感，又兼顾了体积和可维护性。
