<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import ArticleCard from '../components/ArticleCard.vue'
import { articles, allTags } from '../utils/posts'
import { icon, pixelScene } from '../utils/pixel'
import MarioCoinBlock from '../components/MarioCoinBlock.vue'
import { site } from '../data/site'

const latest = computed(() => articles.slice(0, 3))
const recent = computed(() => articles.slice(0, 4))
const tags = computed(() => allTags())
const totalRead = computed(() => articles.reduce((s, a) => s + a.read, 0))
const heroArt = pixelScene(77, 'meadow')
const sunIcon = icon('sun', 54)
const tagCount = (t) => articles.filter((a) => a.tags.includes(t)).length

const typed = ref('')
const words = [site.name, site.author, '一个爱折腾的人']
let timer = null
onMounted(() => {
  let wi = 0, ci = 0, del = false
  const tick = () => {
    const w = words[wi]
    ci += del ? -1 : 1
    typed.value = w.slice(0, ci)
    let d = del ? 55 : 130
    if (!del && ci === w.length) { del = true; d = 1600 }
    else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; d = 350 }
    timer = setTimeout(tick, d)
  }
  tick()
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section class="page">
    <div class="hero">
      <span class="hero-sun" style="color:var(--sun)" v-html="sunIcon"></span>
      <span class="hero-star" style="top:44px;left:38%"></span>
      <span class="hero-star" style="top:94px;left:52%;animation-delay:.8s"></span>
      <span class="hero-star" style="top:30px;left:64%;animation-delay:1.5s"></span>
      <svg class="hero-hills" viewBox="0 0 400 84" preserveAspectRatio="none" aria-hidden="true">
        <path fill="var(--hill-1)" d="M0 84V44h24v-8h20v6h26V30h22v10h28v-6h24v10h28V28h22v12h28V32h24v10h26V26h23v16h28V34h22v8h24V36h28v10h28V40h26v44z"/>
        <path fill="var(--hill-2)" d="M0 84V62h32v-8h24v6h30V52h26v8h30v-6h28v10h30V54h28v8h32V56h26v8h30v-6h28v10h30V58h26v26z"/>
        <path fill="var(--hill-3)" d="M0 84V72h40v-6h30v4h38V66h34v6h40v-6h36v8h42v-6h36v4h44v-6h60v14z"/>
      </svg>
      <div class="hero-content">
        <div class="hero-badge">★ HELLO, TRAVELER ★</div>
        <h1>你好，我是 <span>{{ typed }}</span><span class="cursor"></span></h1>
        <p>{{ site.intro }}</p>
        <div class="hero-actions">
          <RouterLink class="btn" to="/articles"><span v-html="icon('articles', 18)"></span> 阅读文章</RouterLink>
          <RouterLink class="btn btn-ghost" to="/about"><span v-html="icon('about', 18)"></span> 关于我</RouterLink>
        </div>
      </div>
      <div class="hero-art">
        <div class="hero-art-frame" v-html="heroArt"></div>
        <span class="hero-art-tag">welcome to my island!</span>
      </div>
    </div>

    <div class="stats">
      <div class="card stat">
        <span class="ico-wrap" v-html="icon('articles', 20)"></span>
        <div><div class="v">{{ articles.length }}</div><div class="k">篇文章</div></div>
      </div>
      <div class="card stat">
        <span class="ico-wrap" v-html="icon('star', 20)"></span>
        <div><div class="v">{{ tags.length }}</div><div class="k">个标签</div></div>
      </div>
      <div class="card stat">
        <span class="ico-wrap" v-html="icon('clock', 20)"></span>
        <div><div class="v">{{ totalRead }}</div><div class="k">分钟阅读</div></div>
      </div>
      <div class="card stat">
        <span class="ico-wrap" v-html="icon('home', 20)"></span>
        <div><div class="v">2026</div><div class="k">小站开张</div></div>
      </div>
    </div>

    <div class="sec-head">
      <div><div class="en">LATEST POSTS</div><h2>最新文章</h2></div>
      <RouterLink class="sec-more" to="/articles">ALL ARTICLES →</RouterLink>
    </div>
    <div class="art-grid">
      <ArticleCard v-for="(a, i) in latest" :key="a.slug" :article="a" :index="i" />
    </div>

    <div class="sec-head">
      <div><div class="en">EXPLORE</div><h2>近期动态 &amp; 标签</h2></div>
    </div>
    <div class="home-cols">
      <div class="card mini-list">
        <div v-for="a in recent" :key="a.slug" class="mini-item" style="cursor:pointer" @click="$router.push('/article/' + a.slug)">
          <span class="mi-ico" v-html="icon('star', 16)"></span>
          <div>
            <div class="mi-t">{{ a.title }}</div>
            <div class="mi-d">{{ a.tags.join(' · ') }}</div>
          </div>
          <span class="mi-r">{{ a.date.replace(/-/g, '.') }}</span>
        </div>
      </div>
      <div>
        <div class="card tag-cloud">
          <RouterLink
            v-for="t in tags"
            :key="t"
            class="chip"
            :to="{ path: '/articles', query: { tag: t } }"
          >
            {{ t }} <span style="font-family:VT323,monospace;font-size:15px;color:var(--text-muted)">{{ tagCount(t) }}</span>
          </RouterLink>
        </div>
        <div class="card quote-card">
          <div class="qmark">“</div>
          <p>像素不只是风格，它提醒我们用更少的元素，把重要的事讲清楚。</p>
          <div class="who">— PursuitM</div>
        </div>
      </div>
    </div>

    <MarioCoinBlock />
  </section>
</template>
