import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const POSTS_DIR = fileURLToPath(new URL('./src/content/posts', import.meta.url))
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,79}$/
const MAX_BODY = 2 * 1024 * 1024

function send(res, status, data) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(data))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY) {
        reject(new Error('内容过大，上限 2MB'))
        req.destroy()
        return
      }
      raw += chunk
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        reject(new Error('请求体不是有效的 JSON'))
      }
    })
    req.on('error', reject)
  })
}

function postFile(slug) {
  if (!SLUG_RE.test(slug)) return null
  const base = path.resolve(POSTS_DIR)
  const file = path.resolve(base, slug + '.md')
  return path.dirname(file) === base ? file : null
}

export default function studioApi() {
  return {
    name: 'studio-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://localhost')
        if (!url.pathname.startsWith('/api/studio/')) return next()
        try {
          if (url.pathname === '/api/studio/posts' && req.method === 'GET') {
            const names = (await fs.readdir(POSTS_DIR)).filter((n) => n.endsWith('.md'))
            const posts = await Promise.all(names.map(async (n) => {
              const file = path.join(POSTS_DIR, n)
              const [raw, stat] = await Promise.all([fs.readFile(file, 'utf8'), fs.stat(file)])
              return { slug: n.replace(/\.md$/, ''), raw, mtime: stat.mtimeMs }
            }))
            return send(res, 200, { posts })
          }
          const m = url.pathname.match(/^\/api\/studio\/posts\/([^/]+)$/)
          if (m) {
            let slug
            try {
              slug = decodeURIComponent(m[1])
            } catch {
              return send(res, 400, { error: '文件名不合法' })
            }
            const file = postFile(slug)
            if (!file) return send(res, 400, { error: '文件名只能包含小写字母、数字和连字符，且以字母或数字开头' })
            if (req.method === 'GET') {
              const raw = await fs.readFile(file, 'utf8')
              return send(res, 200, { slug, raw })
            }
            if (req.method === 'PUT') {
              const body = await readBody(req)
              if (typeof body.raw !== 'string' || !body.raw.trim()) return send(res, 400, { error: '内容不能为空' })
              await fs.mkdir(POSTS_DIR, { recursive: true })
              await fs.writeFile(file, body.raw.replace(/\r\n/g, '\n'), 'utf8')
              if (body.from && body.from !== slug) {
                const oldFile = postFile(body.from)
                if (oldFile) await fs.rm(oldFile, { force: true })
              }
              return send(res, 200, { ok: true, slug })
            }
            if (req.method === 'DELETE') {
              await fs.unlink(file)
              return send(res, 200, { ok: true })
            }
          }
          return send(res, 404, { error: '接口不存在' })
        } catch (e) {
          if (e && e.code === 'ENOENT') return send(res, 404, { error: '文章不存在' })
          return send(res, 500, { error: (e && e.message) || '服务器错误' })
        }
      })
    }
  }
}
