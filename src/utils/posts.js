import { renderMarkdown } from './markdown'
import { rng, SCENE_VARIANTS } from './pixel'

const files = import.meta.glob('../content/posts/*.md', { query: '?raw', import: 'default', eager: true })

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  const meta = {}
  let body = raw
  if (m) {
    body = raw.slice(m[0].length)
    m[1].split(/\r?\n/).forEach((line) => {
      const kv = line.match(/^([\w-]+):\s*(.*)$/)
      if (!kv) return
      let val = kv[2].trim()
      if (val.startsWith('[') && val.endsWith(']')) {
        val = val.slice(1, -1).split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean)
      } else {
        val = val.replace(/^['"]|['"]$/g, '')
      }
      meta[kv[1]] = val
    })
  }
  return { meta, body: body.trim() }
}

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0
  return Math.abs(h)
}

const posts = Object.entries(files).map(([path, raw]) => {
  const slug = path.split('/').pop().replace(/\.md$/, '')
  const { meta, body } = parseFrontmatter(raw)
  const { html, toc } = renderMarkdown(body)
  const seed = meta.seed ? Number(meta.seed) : (hash(slug) % 90) + 1
  const variant = meta.variant || SCENE_VARIANTS[seed % SCENE_VARIANTS.length]
  const read = meta.read ? Number(meta.read) : Math.max(1, Math.round(body.replace(/\s+/g, '').length / 350))
  return {
    slug,
    title: meta.title || slug,
    date: meta.date || '2026-01-01',
    tags: Array.isArray(meta.tags) ? meta.tags : meta.tags ? [meta.tags] : [],
    excerpt: meta.excerpt || '',
    read,
    seed,
    variant,
    html,
    toc,
    body
  }
}).sort((a, b) => (a.date < b.date ? 1 : -1))

export const articles = posts.map(({ body, html, toc, ...meta }) => meta)

export function getArticle(slug) {
  return posts.find((p) => p.slug === slug) || null
}

export function allTags() {
  const m = {}
  posts.forEach((p) => p.tags.forEach((t) => { m[t] = (m[t] || 0) + 1 }))
  return Object.keys(m).sort((a, b) => m[b] - m[a])
}

export function pad2(n) {
  return n < 10 ? '0' + n : String(n)
}

export function formatDate(s) {
  const d = new Date(s + 'T00:00:00')
  return `${d.getFullYear()}.${pad2(d.getMonth() + 1)}.${pad2(d.getDate())}`
}

export { rng }
