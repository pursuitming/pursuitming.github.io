<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { articles, getArticle, formatDate } from '../utils/posts'
import { pixelScene, icon } from '../utils/pixel'

const route = useRoute()
const article = computed(() => getArticle(route.params.slug))
const cover = computed(() => (article.value ? pixelScene(article.value.seed, article.value.variant) : ''))

const idx = computed(() => articles.findIndex((a) => a.slug === route.params.slug))
const prev = computed(() => (idx.value > 0 ? articles[idx.value - 1] : null))
const next = computed(() => (idx.value >= 0 && idx.value < articles.length - 1 ? articles[idx.value + 1] : null))

const progress = ref(0)
const activeId = ref('')
const proseEl = ref(null)

function onScroll() {
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0
  if (proseEl.value) {
    const heads = proseEl.value.querySelectorAll('h2[id], h3[id]')
    let cur = ''
    for (const h of heads) {
      if (h.getBoundingClientRect().top <= 140) cur = h.id
      else break
    }
    activeId.value = cur
  }
}

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function copyFallback(txt, done) {
  const ta = document.createElement('textarea')
  ta.value = txt
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try { document.execCommand('copy') } catch (e) {}
  ta.remove()
  done()
}

function onProseClick(e) {
  const btn = e.target.closest('.code-copy')
  if (!btn) return
  const pre = btn.closest('.code-block') && btn.closest('.code-block').querySelector('pre')
  if (!pre) return
  const done = () => {
    btn.textContent = 'COPIED!'
    setTimeout(() => { btn.textContent = 'COPY' }, 1400)
  }
  const txt = pre.innerText
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(done, () => copyFallback(txt, done))
  } else copyFallback(txt, done)
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.params.slug, () => {
  activeId.value = ''
  nextTick(onScroll)
})
</script>

<template>
  <div class="progress" :style="{ opacity: route.path.startsWith('/article/') && article ? 1 : 0 }">
    <div class="progress-bar" :style="{ width: progress + '%' }"></div>
  </div>

  <section v-if="article" class="page">
    <div class="crumb">
      <RouterLink to="/">主页</RouterLink><span class="sep">/</span>
      <RouterLink to="/articles">文章</RouterLink><span class="sep">/</span>
      <span>{{ article.slug }}</span>
    </div>
    <div class="detail-layout">
      <div>
        <article class="card article-card">
          <header class="article-head">
            <div class="a-tags"><span v-for="t in article.tags" :key="t" class="pill">{{ t }}</span></div>
            <h1>{{ article.title }}</h1>
            <div class="article-meta">
              <span class="mi"><span v-html="icon('clock', 15)"></span>{{ formatDate(article.date) }}</span>
              <span class="mi"><span v-html="icon('articles', 15)"></span>{{ article.read }} 分钟阅读</span>
              <span class="mi"><span v-html="icon('star', 15)"></span>{{ article.tags.join(' / ') }}</span>
            </div>
          </header>
          <div class="article-cover" v-html="cover"></div>
          <div id="prose" ref="proseEl" class="prose" v-html="article.html" @click="onProseClick"></div>
        </article>
        <div class="post-nav">
          <div v-if="prev" class="card card-hover pn" @click="$router.push('/article/' + prev.slug)">
            <div class="pn-k">← PREV</div>
            <div class="pn-t">{{ prev.title }}</div>
          </div>
          <div v-else></div>
          <div v-if="next" class="card card-hover pn next" @click="$router.push('/article/' + next.slug)">
            <div class="pn-k">NEXT →</div>
            <div class="pn-t">{{ next.title }}</div>
          </div>
        </div>
      </div>
      <aside class="card toc">
        <div class="toc-title">CONTENTS</div>
        <a
          v-for="item in article.toc"
          :key="item.id"
          :href="'#' + item.id"
          :class="[item.level === 3 ? 'l3' : '', { active: activeId === item.id }]"
          @click.prevent="scrollTo(item.id)"
        >{{ item.text }}</a>
      </aside>
    </div>
  </section>

  <section v-else class="page">
    <div class="card empty-tip" style="margin-top:20px">
      没有找到这篇文章，可能已经被移动或删除。<br /><br />
      <RouterLink class="btn btn-sm" to="/articles">返回文章列表</RouterLink>
    </div>
  </section>
</template>
