<script setup>
import { computed } from 'vue'
import { pixelScene } from '../utils/pixel'

const props = defineProps({
  en: { type: String, required: true },
  title: { type: String, required: true },
  desc: { type: String, default: '' },
  seed: { type: Number, default: 5 },
  variant: { type: String, default: 'meadow' }
})

const art = computed(() => pixelScene(props.seed, props.variant))
</script>

<template>
  <div class="page-head">
    <div>
      <div class="en">{{ en }}</div>
      <h1>{{ title }}</h1>
      <p>{{ desc }}</p>
    </div>
    <div class="ph-art" v-html="art"></div>
  </div>
</template>
