<script setup>
import PageHead from '../components/PageHead.vue'
import { friends, site } from '../data/site'
import { pixelAvatar, icon } from '../utils/pixel'
</script>

<template>
  <section class="page">
    <PageHead en="FRIENDS" title="友情链接" desc="互联网很大，很高兴认识这些有趣的朋友。" :seed="19" variant="meadow" />
    <div v-if="friends.length" class="friend-grid">
      <div v-for="f in friends" :key="f.name" class="card card-hover friend-card">
        <div class="friend-avatar" v-html="pixelAvatar(f.seed)"></div>
        <div>
          <h4>{{ f.name }}</h4>
          <p>{{ f.desc }}</p>
          <a class="f-url" :href="f.url" target="_blank" rel="noopener">
            <span v-html="icon('arrow', 12)"></span> {{ f.url.replace(/^https?:\/\//, '') }}
          </a>
        </div>
      </div>
    </div>
    <div class="card friend-apply">
      <h3>想要交换友链？</h3>
      <p>欢迎到 <a :href="'https://' + site.github" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline">GitHub 仓库</a> 提 Issue 告诉我你的站点信息，格式：<code>名称</code> + <code>简介</code> + <code>链接</code>。申请前请先在你的站点加上本站链接，审核通过后会展示在这里。</p>
    </div>
  </section>
</template>
