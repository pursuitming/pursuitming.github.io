<script setup>
import { ref, computed } from 'vue'

const hex = ref('#4F8A45')

const parsed = computed(() => {
  let h = hex.value.trim().replace(/^#/, '')
  if (/^[0-9a-fA-F]{3}$/.test(h)) h = h.split('').map((c) => c + c).join('')
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  const rn = r / 255, gn = g / 255, bn = b / 255
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn)
  const l = (max + min) / 2
  let s = 0, hue = 0
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    if (max === rn) hue = ((gn - bn) / d + (gn < bn ? 6 : 0))
    else if (max === gn) hue = (bn - rn) / d + 2
    else hue = (rn - gn) / d + 4
    hue *= 60
  }
  return {
    hex: '#' + h.toUpperCase(),
    rgb: `rgb(${r}, ${g}, ${b})`,
    hsl: `hsl(${Math.round(hue)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`,
    r, g, b
  }
})

const presets = ['#4F8A45', '#2E83A8', '#C65F38', '#3AA9DC', '#F5C31C', '#F0A8A0', '#2B3026', '#F5F0E8']
</script>

<template>
  <div>
    <div class="tool-row" style="align-items:flex-start;gap:18px">
      <div class="color-preview" :style="{ background: parsed ? parsed.hex : 'transparent' }"></div>
      <div style="flex:1;min-width:220px">
        <div class="tool-field">
          <label>HEX 颜色值（支持 #RGB / #RRGGBB）</label>
          <input v-model="hex" class="tin" placeholder="#4F8A45" spellcheck="false" />
        </div>
        <div class="tool-row" style="margin-bottom:10px">
          <button v-for="c in presets" :key="c" :title="c" :aria-label="c" :style="{ width: '24px', height: '24px', borderRadius: '7px', background: c, border: '2px solid var(--border)', boxShadow: '0 2px 0 var(--border)' }" @click="hex = c"></button>
        </div>
      </div>
    </div>
    <div v-if="parsed" class="tool-field" style="margin-top:16px;margin-bottom:0">
      <label>转换结果</label>
      <div class="tool-out">{{ parsed.hex }}
{{ parsed.rgb }}
{{ parsed.hsl }}</div>
    </div>
    <span v-else class="tp-msg err">✗ 请输入合法的颜色值，例如 #4F8A45 或 #abc</span>
  </div>
</template>
