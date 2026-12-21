<script setup>
import { ref, computed, nextTick } from 'vue'
import PageHead from '../components/PageHead.vue'
import { toolList } from '../data/site'
import { icon } from '../utils/pixel'
import JsonTool from '../components/tools/JsonTool.vue'
import TimestampTool from '../components/tools/TimestampTool.vue'
import Base64Tool from '../components/tools/Base64Tool.vue'
import ColorTool from '../components/tools/ColorTool.vue'
import UuidTool from '../components/tools/UuidTool.vue'
import RegexTool from '../components/tools/RegexTool.vue'

const comps = { json: JsonTool, timestamp: TimestampTool, base64: Base64Tool, color: ColorTool, uuid: UuidTool, regex: RegexTool }
const active = ref('json')
const activeTool = computed(() => toolList.find((t) => t.id === active.value) || toolList[0])
const current = computed(() => comps[active.value] || JsonTool)

function open(id) {
  active.value = id
  nextTick(() => {
    const el = document.getElementById('toolPanel')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
}
</script>

<template>
  <section class="page">
    <PageHead
      en="TOOLS"
      title="实用工具集"
      desc="一些纯前端的小工具，打开即用，数据不会离开你的浏览器。"
      :seed="53"
      variant="meadow"
    />
    <div class="tool-grid">
      <button
        v-for="t in toolList"
        :key="t.id"
        class="card card-hover tool-card"
        :class="{ 'tool-active': active === t.id }"
        @click="open(t.id)"
      >
        <span class="tool-ico" v-html="icon(t.icon, 22)"></span>
        <h3>{{ t.name }}</h3>
        <p>{{ t.desc }}</p>
        <span class="t-go">{{ active === t.id ? 'RUNNING ●' : 'OPEN TOOL →' }}</span>
      </button>
    </div>
    <div id="toolPanel" class="card tool-panel">
      <div class="tp-head">
        <h3>{{ activeTool.name }}</h3>
        <span class="pill">LIVE DEMO</span>
      </div>
      <component :is="current" :key="active" />
    </div>
  </section>
</template>
