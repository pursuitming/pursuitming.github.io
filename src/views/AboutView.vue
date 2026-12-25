<script setup>
import PageHead from '../components/PageHead.vue'
import { site, skills, timeline } from '../data/site'
import { pixelAvatar, icon } from '../utils/pixel'

const bars = (level) => Array.from({ length: 10 }, (_, i) => i < level)
</script>

<template>
  <section class="page">
    <PageHead en="ABOUT" title="关于我" desc="后端开发者，喜欢折腾 AI、服务端和像素画。" :seed="8" variant="meadow" />
    <div class="about-grid">
      <div class="card profile-card">
        <div class="profile-avatar" v-html="pixelAvatar(6)"></div>
        <h2>{{ site.author }}</h2>
        <div class="role">{{ site.role }}</div>
        <div style="margin-bottom:12px">
          <span v-for="t in site.tags" :key="t" class="pill" style="margin:0 3px 6px">{{ t }}</span>
        </div>
        <p class="bio">{{ site.bio }}</p>
        <div class="profile-contact">
          <a v-if="site.email" :href="'mailto:' + site.email"><span v-html="icon('mail', 15)"></span> {{ site.email }}</a>
          <a :href="'https://' + site.github" target="_blank" rel="noopener"><span v-html="icon('star', 15)"></span> {{ site.github }}</a>
          <a :href="'https://' + site.domain" target="_blank" rel="noopener"><span v-html="icon('arrow', 15)"></span> {{ site.domain }}</a>
        </div>
      </div>
      <div class="about-main">
        <div class="card">
          <h3>你好，很高兴认识你</h3>
          <p>欢迎来到我的小站！我是一名后端开发者，平时喜欢研究服务端、数据库和自托管服务，也爱折腾界面设计与像素艺术。建这个博客的初衷很简单——把学到的东西记下来，顺便把它做成自己喜欢的样子。</p>
        </div>
        <div class="card">
          <h3>技能树</h3>
          <div v-for="sk in skills" :key="sk.name" class="skill">
            <div class="skill-top"><span>{{ sk.name }}</span><span>{{ sk.level * 10 }}%</span></div>
            <div class="skill-bar">
              <i v-for="(on, i) in bars(sk.level)" :key="i" :class="{ on }"></i>
            </div>
          </div>
        </div>
        <div class="card">
          <h3>时间线</h3>
          <div class="timeline">
            <div v-for="t in timeline" :key="t.date" class="tl-item">
              <div class="tl-date">{{ t.date }}</div>
              <div class="tl-t">{{ t.title }}</div>
              <div class="tl-d">{{ t.desc }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
