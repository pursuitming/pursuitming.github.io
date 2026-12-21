<script setup>
import { RouterLink } from 'vue-router'
import { icon } from '../utils/pixel'
</script>

<template>
  <section class="page">
    <div class="card empty-tip" style="margin-top:20px">
      <div class="pixel-en" style="font-size:48px;color:var(--accent);margin-bottom:10px">404</div>
      <p style="margin-bottom:18px">这片草地还没有被探索过，页面可能已经被移动或删除了。</p>
      <RouterLink class="btn btn-sm" to="/"><span v-html="icon('home', 14)"></span> 回到主页</RouterLink>
    </div>
  </section>
</template>
