<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import PageHead from '../components/PageHead.vue'
import { renderMarkdown } from '../utils/markdown'
import { pixelScene, SCENE_VARIANTS } from '../utils/pixel'

const isDev = import.meta.env.DEV
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,79}$/
const RESTORE_KEY = 'pb-studio-restore'
const VARIANT_LABEL = { meadow: '草地', ocean: '海洋', sunset: '日落', night: '夜晚' }
const VARIANT_OPTIONS = [
  { value: '', label: '自动（按种子）' },
  ...SCENE_VARIANTS.map((v) => ({ value: v, label: (VARIANT_LABEL[v] || v) + ' · ' + v.toUpperCase() }))
]

function today() {
  const d = new Date()
  const p = (n) => (n < 10 ? '0' + n : String(n))
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}
const blank = () => ({ slug: '', title: '', date: today(), tags: '', excerpt: '', read: '', seed: '', variant: '', body: '' })

const form = reactive(blank())
const editing = ref(null)
const posts = ref([])
const msg = ref({ type: '', text: '' })
const busy = ref(false)
const savedSnapshot = ref('')

const snapshot = () => JSON.stringify({ ...form })
const dirty = computed(() => snapshot() !== savedSnapshot.value)

function parseRaw(raw) {
  const f = blank()
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!m) {
    f.body = raw.trim()
    return f
  }
  const keys = ['title', 'date', 'tags', 'excerpt', 'read', 'seed', 'variant']
  m[1].split(/\r?\n/).forEach((line) => {
    const kv = line.match(/^([\w-]+):\s*(.*)$/)
    if (!kv || !keys.includes(kv[1])) return
    let val = kv[2].trim().replace(/^['"]|['"]$/g, '')
    if (kv[1] === 'tags') {
      val = val.replace(/^\[|\]$/g, '').split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean).join(', ')
    }
    f[kv[1]] = val
  })
  f.body = raw.slice(m[0].length).trim()
  return f
}

function cleanText(v) {
  return String(v ?? '').replace(/\r?\n/g, ' ').trim()
}
function fmValue(v) {
  const s = cleanText(v)
  return /^[\["'\s]/.test(s) || /["']$/.test(s) ? '"' + s.replace(/"/g, "'") + '"' : s
}
function serialize() {
  const lines = ['---', `title: ${fmValue(form.title)}`, `date: ${cleanText(form.date)}`]
  const tags = form.tags.split(/[,，]/).map((s) => s.replace(/[[\]"']/g, '').trim()).filter(Boolean)
  if (tags.length) lines.push(`tags: [${tags.join(', ')}]`)
  if (cleanText(form.excerpt)) lines.push(`excerpt: ${fmValue(form.excerpt)}`)
  if (String(form.read).trim() !== '') lines.push(`read: ${cleanText(form.read)}`)
  if (String(form.seed).trim() !== '') lines.push(`seed: ${cleanText(form.seed)}`)
  if (form.variant) lines.push(`variant: ${form.variant}`)
  lines.push('---', '', form.body.replace(/\r\n/g, '\n').replace(/\s+$/, ''), '')
  return lines.join('\n')
}

function setMsg(type, text) {
  msg.value = { type, text }
}

async function refreshList() {
  const r = await fetch('/api/studio/posts')
  if (!r.ok) throw new Error('读取文章列表失败')
  const d = await r.json()
  posts.value = d.posts.map((p) => {
    const f = parseRaw(p.raw)
    return {
      slug: p.slug,
      title: f.title || p.slug,
      date: f.date,
      tags: f.tags ? f.tags.split(', ') : []
    }
  }).sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.slug.localeCompare(b.slug))
}

function applyParsed(f, slug) {
  Object.assign(form, blank(), f)
  form.slug = slug
  editing.value = slug
  savedSnapshot.value = snapshot()
}

function confirmDiscard() {
  return !dirty.value || window.confirm('当前文章有未保存的修改，确定放弃吗？')
}

async function selectPost(p) {
  if (!confirmDiscard()) return
  try {
    const r = await fetch('/api/studio/posts/' + encodeURIComponent(p.slug))
    const d = await r.json().catch(() => ({}))
    if (!r.ok) throw new Error(d.error || '读取文章失败')
    applyParsed(parseRaw(d.raw), p.slug)
    setMsg('', '')
  } catch (e) {
    setMsg('err', e.message)
  }
}

function newPost() {
  if (!confirmDiscard()) return
  Object.assign(form, blank())
  editing.value = null
  savedSnapshot.value = snapshot()
  setMsg('', '')
}

async function save() {
  if (!isDev || busy.value) return
  const slug = form.slug.trim()
  if (!SLUG_RE.test(slug)) return setMsg('err', '文件名只能是小写字母、数字和连字符，且以字母或数字开头')
  if (!cleanText(form.title)) return setMsg('err', '标题不能为空')
  if (!form.body.trim()) return setMsg('err', '正文不能为空')
  if (!editing.value && posts.value.some((p) => p.slug === slug)) {
    return setMsg('err', `已存在同名文章 ${slug}.md，请换个文件名或从左侧打开编辑`)
  }
  busy.value = true
  const from = editing.value
  const raw = serialize()
  sessionStorage.setItem(RESTORE_KEY, JSON.stringify({ editing: slug, form: { ...form, slug } }))
  try {
    const r = await fetch('/api/studio/posts/' + encodeURIComponent(slug), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ raw, from })
    })
    const d = await r.json().catch(() => ({}))
    if (!r.ok) throw new Error(d.error || '保存失败')
    editing.value = slug
    form.slug = slug
    savedSnapshot.value = snapshot()
    setMsg('ok', from && from !== slug ? `已保存并重命名：${from}.md → ${slug}.md` : `已保存到 src/content/posts/${slug}.md`)
    try { await refreshList() } catch (e) {}
    setTimeout(() => sessionStorage.removeItem(RESTORE_KEY), 5000)
  } catch (e) {
    sessionStorage.removeItem(RESTORE_KEY)
    setMsg('err', e.message || '保存失败')
  } finally {
    busy.value = false
  }
}

async function removePost() {
  if (!editing.value || busy.value) return
  if (!window.confirm(`确定删除 ${editing.value}.md 吗？删除后无法恢复。`)) return
  busy.value = true
  const target = editing.value
  try {
    const r = await fetch('/api/studio/posts/' + encodeURIComponent(target), { method: 'DELETE' })
    const d = await r.json().catch(() => ({}))
    if (!r.ok) throw new Error(d.error || '删除失败')
    sessionStorage.removeItem(RESTORE_KEY)
    Object.assign(form, blank())
    editing.value = null
    savedSnapshot.value = snapshot()
    setMsg('ok', `已删除 ${target}.md`)
    try { await refreshList() } catch (e) {}
  } catch (e) {
    setMsg('err', e.message || '删除失败')
  } finally {
    busy.value = false
  }
}

const preview = computed(() => {
  try {
    return renderMarkdown(form.body || '')
  } catch {
    return { html: '', toc: [] }
  }
})
const stat = computed(() => {
  const chars = form.body.replace(/\s+/g, '').length
  return { chars, read: Math.max(1, Math.round(chars / 350)) }
})
const cover = computed(() => pixelScene(Number(form.seed) || 1, form.variant || ''))

function openArticle() {
  if (editing.value && !dirty.value) window.open('/article/' + encodeURIComponent(editing.value), '_blank')
}

function insertTab(e) {
  const el = e.target
  const s = el.selectionStart
  const en = el.selectionEnd
  form.body = form.body.slice(0, s) + '  ' + form.body.slice(en)
  nextTick(() => { el.selectionStart = el.selectionEnd = s + 2 })
}

async function onPreviewClick(e) {
  const btn = e.target.closest('.code-copy')
  if (!btn) return
  const code = btn.closest('.code-block')?.querySelector('pre code')
  if (!code) return
  try { await navigator.clipboard.writeText(code.textContent) } catch (err) {}
  btn.textContent = 'COPIED'
  setTimeout(() => { if (btn.isConnected) btn.textContent = 'COPY' }, 1200)
}

function onKey(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault()
    save()
  }
}
function onBeforeUnload(e) {
  if (dirty.value) {
    e.preventDefault()
    e.returnValue = ''
  }
}

onMounted(async () => {
  savedSnapshot.value = snapshot()
  window.addEventListener('keydown', onKey)
  window.addEventListener('beforeunload', onBeforeUnload)
  if (!isDev) return
  try {
    await refreshList()
    const st = sessionStorage.getItem(RESTORE_KEY)
    if (st) {
      sessionStorage.removeItem(RESTORE_KEY)
      const parsed = JSON.parse(st)
      if (parsed && parsed.form) {
        Object.assign(form, parsed.form)
        editing.value = parsed.editing || null
        savedSnapshot.value = snapshot()
        setMsg('ok', `已保存到 src/content/posts/${parsed.editing}.md`)
      }
    }
  } catch (e) {
    setMsg('err', '无法连接本地写入接口：' + e.message)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('beforeunload', onBeforeUnload)
})
</script>

<template>
  <section class="page">
    <PageHead
      en="STUDIO"
      title="写作台"
      desc="本地写作模式：可视化录入文章，保存后直接生成 Markdown 文件。"
      :seed="88"
      variant="meadow"
    />

    <div v-if="!isDev" class="card studio-offline">
      <h3>写作台仅在本地开发模式可用</h3>
      <p>
        线上构建是纯静态站点，不包含写入接口。请在本地运行 <code>npm run dev</code> 后访问
        <code>/studio</code> 写作，保存的文章会生成在 <code>src/content/posts/</code> 目录。
      </p>
    </div>

    <div v-else class="studio-layout">
      <aside class="card studio-list">
        <div class="sl-head">
          <span class="en">POSTS ({{ posts.length }})</span>
          <button class="btn btn-sm" type="button" @click="newPost">+ 新建</button>
        </div>
        <p v-if="!posts.length" class="sl-empty">还没有文章，点“新建”开始写第一篇吧。</p>
        <button
          v-for="p in posts"
          :key="p.slug"
          type="button"
          class="sl-item"
          :class="{ active: editing === p.slug }"
          @click="selectPost(p)"
        >
          <span class="sl-title">{{ p.title }}</span>
          <span class="sl-meta">{{ p.date }} · {{ p.slug }}</span>
        </button>
      </aside>

      <div class="card studio-main">
        <div class="sm-head">
          <div>
            <span class="en">{{ editing ? 'EDITING · ' + editing + '.md' : 'NEW POST' }}</span>
            <h3>{{ editing ? form.title || '未命名文章' : '新建文章' }}</h3>
          </div>
          <div class="sm-actions">
            <button class="btn btn-ghost btn-sm" type="button" :disabled="!editing || dirty" @click="openArticle">查看文章</button>
            <button v-if="editing" class="btn btn-ghost btn-sm btn-danger" type="button" :disabled="busy" @click="removePost">删除</button>
            <button class="btn btn-sm" type="button" :disabled="busy" @click="save">{{ busy ? '保存中…' : '保存 (Ctrl+S)' }}</button>
          </div>
        </div>

        <div class="studio-fields">
          <label class="sf sf-wide">
            <span>标题</span>
            <input v-model="form.title" type="text" placeholder="文章标题" />
          </label>
          <label class="sf sf-half">
            <span>文件名（slug / URL）</span>
            <input v-model.trim="form.slug" type="text" placeholder="my-new-post" spellcheck="false" />
          </label>
          <label class="sf">
            <span>日期</span>
            <input v-model="form.date" type="date" />
          </label>
          <label class="sf">
            <span>阅读时长（分）</span>
            <input v-model="form.read" type="number" min="1" :placeholder="'自动 ' + stat.read" />
          </label>
          <label class="sf sf-half">
            <span>标签（逗号分隔）</span>
            <input v-model="form.tags" type="text" placeholder="随笔, Vue" />
          </label>
          <label class="sf">
            <span>封面种子</span>
            <input v-model="form.seed" type="number" min="1" placeholder="自动" />
          </label>
          <label class="sf">
            <span>封面风格</span>
            <select v-model="form.variant">
              <option v-for="o in VARIANT_OPTIONS" :key="o.value" :value="o.value">{{ o.label }}</option>
            </select>
          </label>
          <label class="sf sf-wide">
            <span>摘要</span>
            <input v-model="form.excerpt" type="text" placeholder="列表和搜索里显示的一句话摘要" />
          </label>
          <div class="sf sf-cover">
            <span>封面预览</span>
            <div class="studio-cover" v-html="cover"></div>
          </div>
        </div>

        <div class="studio-editor">
          <div class="se-col">
            <div class="se-head"><span>MARKDOWN</span><span>{{ stat.chars }} 字 · 约 {{ form.read || stat.read }} 分钟</span></div>
            <textarea
              v-model="form.body"
              class="se-text"
              spellcheck="false"
              placeholder="用 Markdown 写正文，支持 ## 标题、代码块、表格、引用……"
              @keydown.tab.prevent="insertTab"
            ></textarea>
          </div>
          <div class="se-col">
            <div class="se-head"><span>PREVIEW</span><span>目录项 {{ preview.toc.length }}</span></div>
            <div class="se-preview">
              <div v-if="!form.body.trim()" class="se-empty">预览区会随着输入实时渲染</div>
              <div v-else class="prose" v-html="preview.html" @click="onPreviewClick"></div>
            </div>
          </div>
        </div>

        <div class="studio-foot">
          <span v-if="msg.text" class="tp-msg" :class="msg.type">{{ msg.text }}</span>
          <span v-else class="studio-hint">保存即写入 <code>src/content/posts/&lt;slug&gt;.md</code>，站点会自动热更新</span>
          <span v-if="dirty" class="studio-dirty">● 未保存</span>
        </div>
      </div>
    </div>
  </section>
</template>
