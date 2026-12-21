<script setup>
import { RouterLink } from 'vue-router'
import { site } from '../data/site'
</script>

<template>
  <footer class="footer">
    <svg class="footer-grass" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
      <path fill="currentColor" d="M0 40V26h12v-8h8v8h14v-6h10v6h16V18h10v8h14v-6h10v6h16v-8h8v8h14v-6h10v6h18V20h10v6h14v-7h10v7h16v-5h10v5h14v-8h10v8h16v-6h10v6h14v-7h10v7h18V19h10v7h16v-6h10v6h14v-5h10v5h12v14z"/>
    </svg>
    <div class="footer-inner">
      <div><span class="f-brand">{{ site.en }}</span> <span style="margin-left:8px">© 2026 {{ site.name }} · Powered by code and coffee</span></div>
      <div class="f-links">
        <RouterLink to="/articles">文章</RouterLink>
        <RouterLink to="/projects">项目</RouterLink>
        <RouterLink to="/friends">友链</RouterLink>
        <RouterLink to="/tools">工具</RouterLink>
        <RouterLink to="/about">关于</RouterLink>
      </div>
      <div class="f-mono">BUILT WITH ♥ &amp; PIXELS</div>
    </div>
  </footer>
</template>
