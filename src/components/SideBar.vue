<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { icon } from '../utils/pixel'
import { THEMES, theme, setTheme } from '../utils/theme'
import { sidebarOpen, closeSidebar } from '../utils/ui'
import { pad2 } from '../utils/posts'
import { site } from '../data/site'

const route = useRoute()

const NAV = [
  { path: '/', label: '主页', en: 'HOME', icon: 'home' },
  { path: '/articles', label: '文章', en: 'BLOG', icon: 'articles' },
  { path: '/projects', label: '项目', en: 'WORK', icon: 'projects' },
  { path: '/friends', label: '友链', en: 'LINKS', icon: 'friends' },
  { path: '/tools', label: '工具', en: 'TOOLS', icon: 'tools' },
  { path: '/about', label: '关于', en: 'ABOUT', icon: 'about' }
]
if (import.meta.env.DEV) NAV.push({ path: '/studio', label: '写作', en: 'STUDIO', icon: 'edit' })

const activePath = computed(() => (route.path.startsWith('/article/') ? '/articles' : route.path))

const clock = ref('')
let timer = null
function tick() {
  const d = new Date()
  clock.value = `ONLINE · ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`
}
onMounted(() => { tick(); timer = setInterval(tick, 1000) })
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <aside class="sidebar" :class="{ open: sidebarOpen }">
    <RouterLink class="brand" to="/" @click="closeSidebar">
      <span class="brand-logo" style="color:#fff" v-html="icon('leaf', 26)"></span>
      <span>
        <span class="brand-name">{{ site.en }}</span>
        <span class="brand-sub">{{ site.name }}</span>
      </span>
    </RouterLink>
    <div class="nav-label">NAVIGATION</div>
    <nav class="nav">
      <RouterLink
        v-for="n in NAV"
        :key="n.path"
        class="nav-item"
        :class="{ active: activePath === n.path }"
        :to="n.path"
        @click="closeSidebar"
      >
        <span class="ico" v-html="icon(n.icon, 20)"></span>
        <span>{{ n.label }}</span>
        <span class="nav-en">{{ n.en }}</span>
      </RouterLink>
    </nav>
    <div class="sidebar-foot">
      <div class="side-status"><span class="blink"></span><span>{{ clock }}</span></div>
      <div class="theme-box">
        <div class="tb-title"><span>THEME</span><span>{{ theme.toUpperCase() }}</span></div>
        <div class="theme-swatches">
          <button
            v-for="t in THEMES"
            :key="t.id"
            class="swatch"
            :class="[t.cls, { active: theme === t.id }]"
            :title="t.name"
            :aria-label="'切换主题：' + t.name"
            @click="setTheme(t.id)"
          ></button>
        </div>
      </div>
    </div>
  </aside>
</template>
