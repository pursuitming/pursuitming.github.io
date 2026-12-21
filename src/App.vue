<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import SideBar from './components/SideBar.vue'
import TopBar from './components/TopBar.vue'
import FooterBar from './components/FooterBar.vue'
import SearchDialog from './components/SearchDialog.vue'
import GlobalClouds from './components/GlobalClouds.vue'
import { initTheme } from './utils/theme'
import { sidebarOpen, closeSidebar } from './utils/ui'

const COLORS = ['#8FD06F', '#FFD15C', '#6ED2FF', '#F09B6D', '#F0A8A0']

function sparkle(x, y) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  for (let i = 0; i < 6; i++) {
    const s = document.createElement('span')
    s.className = 'spark'
    s.style.left = x + 'px'
    s.style.top = y + 'px'
    s.style.background = COLORS[i % COLORS.length]
    document.body.appendChild(s)
    const dx = (Math.random() - 0.5) * 70
    const dy = -20 - Math.random() * 50
    s.animate(
      [
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(.4)`, opacity: 0 }
      ],
      { duration: 520 + Math.random() * 250, easing: 'cubic-bezier(.2,.7,.3,1)' }
    ).onfinish = () => s.remove()
  }
}

function onClick(e) {
  if (e.target.closest('input, textarea')) return
  sparkle(e.clientX, e.clientY)
}

onMounted(() => {
  initTheme()
  document.addEventListener('click', onClick)
})
onBeforeUnmount(() => document.removeEventListener('click', onClick))
</script>

<template>
  <GlobalClouds />
  <div class="shell">
    <SideBar />
    <div class="sidebar-backdrop" :class="{ show: sidebarOpen }" @click="closeSidebar"></div>
    <div class="main">
      <div class="container">
        <TopBar />
        <router-view />
        <FooterBar />
      </div>
    </div>
  </div>
  <SearchDialog />
</template>
