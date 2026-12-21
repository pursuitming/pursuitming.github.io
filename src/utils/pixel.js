const ICONS = {
  home: ['...##...', '..####..', '.######.', '########', '.#....#.', '.#.##.#.', '.#.##.#.', '.######.'],
  articles: ['.######.', '#......#', '#.####.#', '#......#', '#.####.#', '#......#', '#......#', '.######.'],
  projects: ['..####..', '.#....#.', '#.#..#.#', '#..##..#', '#..##..#', '#.#..#.#', '.#....#.', '..####..'],
  friends: ['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...', '........'],
  tools: ['..#..#..', '.######.', '#.####.#', '#.#..#.#', '#.#..#.#', '#.####.#', '.######.', '..#..#..'],
  about: ['..####..', '.######.', '..####..', '........', '.######.', '########', '########', '.######.'],
  search: ['.####...', '#....#..', '#....#..', '#....#..', '.####...', '....##..', '.....##.', '......##'],
  star: ['...##...', '...##...', '########', '.######.', '..####..', '.##..##.', '.#....#.', '........'],
  leaf: ['......##', '....####', '..####..', '.###.##.', '.##.##..', '..###...', '...#....', '........'],
  clock: ['..####..', '.#....#.', '#...#..#', '#...#..#', '#...####', '#......#', '.#....#.', '..####..'],
  arrow: ['........', '..#.....', '...#....', '########', '...#....', '..#.....', '........', '........'],
  menu: ['........', '.######.', '........', '.######.', '........', '.######.', '........', '........'],
  close: ['#......#', '.#....#.', '..#..#..', '...##...', '...##...', '..#..#..', '.#....#.', '#......#'],
  mail: ['........', '########', '##....##', '#.##.##.', '#..##..#', '#......#', '########', '........'],
  sun: ['...#....', '.#...#..', '..###...', '##.#.##.', '..###...', '.#...#..', '...#....', '........'],
  edit: ['......##', '.....##.', '....##..', '...##...', '..##....', '.##.....', '##......', '#.......']
}

export function icon(name, size = 16) {
  const rows = ICONS[name] || ICONS.star
  let rects = ''
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === '#') rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`
    }
  })
  return `<svg width="${size}" height="${size}" viewBox="0 0 8 8" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`
}

export function rng(seed) {
  let t = (seed | 0) + 0x6d2b79f5
  return function () {
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const PALETTES = {
  meadow: { sky: ['#BFE6E8', '#D8EDE0', '#F2EED7'], sun: '#FFD15C', cloud: '#FFFFFF', far: '#A9CFA4', mid: '#7FB56A', near: '#5E9A52', trunk: '#7A5A3A', leaf: '#4A8442', leafHi: '#8FD06F', light: '#C9E8A8', star: '#FFF6C9' },
  ocean: { sky: ['#A8D4EC', '#C9E4F2', '#E9F2F4'], sun: '#FFE08A', cloud: '#FFFFFF', far: '#9CC9D9', mid: '#6FB3C9', near: '#4E93AE', trunk: '#5A4A44', leaf: '#3F8FA8', leafHi: '#7FD4E8', light: '#BDE6F2', star: '#FFF6C9' },
  sunset: { sky: ['#F2A278', '#F7C49B', '#FBE3C8'], sun: '#FFF0B8', cloud: '#FFF3E4', far: '#E0A57E', mid: '#C97C55', near: '#A85C3C', trunk: '#4A2B22', leaf: '#8E4A30', leafHi: '#F0A26E', light: '#F6C79A', star: '#FFF3C4' },
  night: { sky: ['#0E1726', '#152338', '#1D3149'], sun: '#F3E9B8', cloud: '#2C4058', far: '#1F3A4C', mid: '#1A3345', near: '#15293A', trunk: '#0E1A24', leaf: '#1B3D42', leafHi: '#2F6D6A', light: '#3E8380', star: '#F5F0CF' }
}
export const SCENE_VARIANTS = Object.keys(PALETTES)

export function pixelScene(seed, variant) {
  const W = 40, H = 22, C = 4
  const keys = Object.keys(PALETTES)
  const r = rng(seed || 1)
  const v = variant || keys[Math.floor(r() * keys.length)]
  const p = PALETTES[v] || PALETTES.meadow
  const night = v === 'night'
  let s = ''
  const cell = (x, y, w, h, fill) => { s += `<rect x="${x * C}" y="${y * C}" width="${w * C}" height="${h * C}" fill="${fill}"/>` }

  cell(0, 0, W, 9, p.sky[0])
  cell(0, 9, W, 5, p.sky[1])
  cell(0, 14, W, 8, p.sky[2])

  if (night || v === 'sunset') {
    for (let i = 0; i < (night ? 12 : 5); i++) cell(Math.floor(r() * W), Math.floor(r() * 9), 1, 1, p.star)
  }
  const sx = 5 + Math.floor(r() * 22), sy = 2 + Math.floor(r() * 3)
  cell(sx, sy, 4, 4, p.sun)
  cell(sx - 1, sy + 1, 6, 2, p.sun)
  cell(sx + 1, sy - 1, 2, 6, p.sun)
  if (night) { cell(sx + 1, sy + 1, 3, 3, p.sky[0]); cell(sx + 3, sy, 2, 2, p.sky[0]) }

  for (let i = 0; i < 2; i++) {
    const cx = Math.floor(r() * (W - 10)), cy = 3 + Math.floor(r() * 4)
    cell(cx, cy + 1, 8, 1, p.cloud)
    cell(cx + 2, cy, 4, 1, p.cloud)
    if (r() > 0.5) cell(cx + 6, cy, 2, 1, p.cloud)
  }

  const layers = [
    { base: 12, amp: 1.6, freq: 0.33, ph: r() * 6, fill: p.far, hi: null },
    { base: 15, amp: 2.2, freq: 0.27, ph: r() * 6, fill: p.mid, hi: p.light },
    { base: 18, amp: 1.4, freq: 0.42, ph: r() * 6, fill: p.near, hi: p.leafHi }
  ]
  layers.forEach((L) => {
    for (let x = 0; x < W; x++) {
      const top = Math.round(L.base + Math.sin(x * L.freq + L.ph) * L.amp)
      cell(x, top, 1, H - top, L.fill)
      if (L.hi && x % 2 === 0) cell(x, top, 1, 1, L.hi)
    }
  })
  const treeCount = 2 + Math.floor(r() * 2)
  for (let i = 0; i < treeCount; i++) {
    const tx = 4 + Math.floor(r() * (W - 9))
    const baseRow = Math.round(18 + Math.sin(tx * 0.42 + layers[2].ph) * 1.4)
    const th = 2 + Math.floor(r() * 2)
    cell(tx + 1, baseRow - th, 1, th + 1, p.trunk)
    cell(tx, baseRow - th - 2, 3, 2, p.leaf)
    cell(tx + 1, baseRow - th - 3, 1, 1, p.leaf)
    cell(tx, baseRow - th - 2, 1, 1, p.leafHi)
    if (r() > 0.45) { cell(tx + 2, baseRow - th, 1, 1, p.leaf); cell(tx, baseRow - th, 1, 1, p.leaf) }
  }
  if (night) {
    for (let i = 0; i < 5; i++) cell(2 + Math.floor(r() * (W - 4)), 17 + Math.floor(r() * 4), 1, 1, '#FFE08A')
  }
  return `<svg viewBox="0 0 160 88" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`
}

const AVATAR_BG = ['#F6E7C8', '#DCEBDC', '#E4E4F4', '#F4DDE0', '#D8EAF2', '#F2E6CF']
const AVATAR_FG = ['#4F8A45', '#2E83A8', '#C65F38', '#7A5FA8', '#B0553C', '#3E8E7E']
export function pixelAvatar(seed) {
  const r = rng(seed * 7 + 3)
  const bg = AVATAR_BG[Math.floor(r() * AVATAR_BG.length)]
  const fg = AVATAR_FG[Math.floor(r() * AVATAR_FG.length)]
  const fg2 = AVATAR_BG[Math.floor(r() * AVATAR_BG.length)]
  let s = `<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true"><rect width="8" height="8" fill="${bg}"/>`
  for (let y = 1; y < 8; y++) {
    for (let x = 0; x < 4; x++) {
      if (r() > 0.48) {
        const c = r() > 0.8 ? fg2 : fg
        s += `<rect x="${x}" y="${y}" width="1" height="1" fill="${c}"/><rect x="${7 - x}" y="${y}" width="1" height="1" fill="${c}"/>`
      }
    }
  }
  return s + '</svg>'
}

export function pixelCloud(w) {
  const W = Math.round(w / 4), C = 4
  let s = `<rect x="0" y="8" width="${W * C}" height="8" fill="currentColor"/>`
  s += `<rect x="8" y="4" width="${(W - 8) * C - 8}" height="8" fill="currentColor"/>`
  s += `<rect x="20" y="0" width="${Math.max(12, (W - 14) * C)}" height="8" fill="currentColor"/>`
  return `<svg viewBox="0 0 ${W * C} 20" width="${W * C}" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`
}
