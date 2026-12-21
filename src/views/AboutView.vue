<script setup>
import PageHead from '../components/PageHead.vue'
import { site, skills, timeline } from '../data/site'
import { pixelAvatar, icon } from '../utils/pixel'

const bars = (level) => Array.from({ length: 10 }, (_, i) => i < level)
</script>

<template>
  <section class="page">
    <PageHead en="ABOUT" title="关于我" desc="一个喜欢折腾像素风的小小开发者。" :seed="8" variant="meadow" />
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
          <a :href="'mailto:' + site.email"><span v-html="icon('mail', 15)"></span> {{ site.email }}</a>
          <a href="#"><span v-html="icon('star', 15)"></span> {{ site.github }}</a>
          <a href="#"><span v-html="icon('arrow', 15)"></span> {{ site.domain }}</a>
        </div>
      </div>
      <div class="about-main">
        <div class="card">
          <h3>你好，很高兴认识你</h3>
          <p>欢迎来到我的小站！我是一名前端开发者，对一切「看得见摸得着」的东西都感兴趣：界面设计、像素艺术、自托管服务。建这个博客的初衷很简单——把学到的东西记下来，顺便把它做成自己喜欢的样子。</p>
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
