import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import bash from 'highlight.js/lib/languages/bash'
import json from 'highlight.js/lib/languages/json'
import css from 'highlight.js/lib/languages/css'
import xml from 'highlight.js/lib/languages/xml'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import yaml from 'highlight.js/lib/languages/yaml'
import python from 'highlight.js/lib/languages/python'
import 'highlight.js/styles/github-dark.css'

const langs = { javascript, typescript, bash, json, css, xml, dockerfile, yaml, python }
Object.entries(langs).forEach(([name, lang]) => hljs.registerLanguage(name, lang))

const md = new MarkdownIt({ html: false, linkify: true, breaks: false })
const esc = md.utils.escapeHtml

md.renderer.rules.fence = (tokens, idx) => {
  const token = tokens[idx]
  const lang = (token.info || '').trim().split(/\s+/)[0].toLowerCase()
  const known = lang && hljs.getLanguage(lang)
  const code = known ? hljs.highlight(token.content, { language: lang, ignoreIllegals: true }).value : esc(token.content)
  const label = known ? hljs.getLanguage(lang).name || lang : (lang || 'text')
  return `<div class="code-block"><div class="code-head"><span class="code-lang">${esc(label.toUpperCase())}</span><button class="code-copy" type="button">COPY</button></div><pre><code class="hljs">${code}</code></pre></div>\n`
}

md.renderer.rules.table_open = () => '<div class="table-wrap"><table>'
md.renderer.rules.table_close = () => '</table></div>'

function slugger() {
  const counts = {}
  return (text) => {
    const base = text.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '') || 'section'
    counts[base] = (counts[base] || 0) + 1
    return counts[base] > 1 ? `${base}-${counts[base]}` : base
  }
}

function inlineText(token) {
  if (!token || !token.children) return ''
  return token.children.filter((c) => c.type === 'text' || c.type === 'code_inline').map((c) => c.content).join('')
}

export function renderMarkdown(src) {
  const env = {}
  const tokens = md.parse(src, env)
  const slug = slugger()
  const toc = []
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i]
    if (t.type === 'heading_open' && (t.tag === 'h2' || t.tag === 'h3')) {
      const text = inlineText(tokens[i + 1])
      const id = slug(text)
      t.attrSet('id', id)
      toc.push({ id, text, level: t.tag === 'h2' ? 2 : 3 })
    }
  }
  const html = md.renderer.render(tokens, md.options, env)
  return { html, toc }
}
