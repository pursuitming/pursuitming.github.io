<script setup>
import PageHead from '../components/PageHead.vue'
import { projects } from '../data/site'
import { pixelScene, icon } from '../utils/pixel'
import { SCENE_VARIANTS } from '../utils/pixel'

const sceneOf = (p) => pixelScene(p.seed, SCENE_VARIANTS[p.seed % SCENE_VARIANTS.length])
</script>

<template>
  <section class="page">
    <PageHead en="PROJECTS" title="项目展示" desc="一些自己写的开源项目和小工具，持续更新中。" :seed="43" variant="meadow" />
    <div class="sec-head" style="margin-top:24px">
      <div><div class="en">SELECTED WORK</div><h2>精选项目</h2></div>
    </div>
    <div class="proj-grid">
      <div v-for="p in projects" :key="p.name" class="card card-hover proj-card">
        <div class="proj-ico" v-html="sceneOf(p)"></div>
        <div>
          <h3>{{ p.name }}</h3>
          <p>{{ p.desc }}</p>
          <div class="proj-tech"><span v-for="t in p.tech" :key="t">{{ t }}</span></div>
          <div class="proj-links">
            <a v-for="l in p.links" :key="l.label" class="btn btn-ghost btn-sm" :href="l.url">
              <span v-html="icon('arrow', 13)"></span> {{ l.label }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
