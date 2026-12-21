<script setup>
import { pixelCloud } from '../utils/pixel'

const clouds = [
  { w: 110, top: '7%', dur: 62, delay: -20, op: 0.72 },
  { w: 78, top: '23%', dur: 84, delay: -56, op: 0.62 },
  { w: 60, top: '40%', dur: 104, delay: -14, op: 0.55 },
  { w: 96, top: '58%', dur: 72, delay: -40, op: 0.62 },
  { w: 50, top: '77%', dur: 122, delay: -78, op: 0.5 },
  { w: 68, top: '91%', dur: 94, delay: -30, op: 0.45 }
]
const svgs = clouds.map((c) => pixelCloud(c.w))
</script>

<template>
  <div class="cloud-layer" aria-hidden="true">
    <span
      v-for="(c, i) in clouds"
      :key="i"
      class="cloud-float"
      :style="{
        top: c.top,
        width: c.w + 'px',
        opacity: c.op,
        animationDuration: c.dur + 's',
        animationDelay: c.delay + 's'
      }"
      v-html="svgs[i]"
    ></span>
  </div>
</template>
