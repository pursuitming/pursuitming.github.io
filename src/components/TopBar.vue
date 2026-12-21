<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { icon } from '../utils/pixel'
import { sidebarOpen, searchOpen } from '../utils/ui'

const route = useRoute()
const title = computed(() => (route.path.startsWith('/article/') ? '文章详情' : route.meta.title || '主页'))
</script>

<template>
  <div class="topbar">
    <div style="display:flex;align-items:center;gap:12px">
      <button class="mobile-menu-btn" aria-label="打开菜单" @click="sidebarOpen = true" v-html="icon('menu', 18)"></button>
      <div class="topbar-title"><span class="slash">~/</span><span>{{ title }}</span></div>
    </div>
    <div class="top-actions">
      <button class="search-btn" @click="searchOpen = true">
        <span v-html="icon('search', 15)"></span>
        <span class="sc-label">搜索文章…</span>
        <kbd>Ctrl K</kbd>
      </button>
    </div>
  </div>
</template>
