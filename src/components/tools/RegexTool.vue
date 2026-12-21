<script setup>
import { ref, computed } from 'vue'

const pattern = ref('\\d+')
const flags = ref('g')
const text = ref('订单 20261218 共 3 件商品，金额 128.50 元。\n联系时间：2026-12-18 16:30。')

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

const result = computed(() => {
  let re
  try {
    re = new RegExp(pattern.value, flags.value.replace(/[^dgimsuvy]/g, ''))
  } catch (e) {
    return { matches: [], error: e.message }
  }
  const matches = []
  try {
    if (re.global) {
      let m
      let guard = 0
      while ((m = re.exec(text.value)) !== null && guard++ < 500) {
        matches.push({ index: m.index, text: m[0], groups: m.slice(1) })
        if (m[0] === '') re.lastIndex++
      }
    } else {
      const m = re.exec(text.value)
      if (m) matches.push({ index: m.index, text: m[0], groups: m.slice(1) })
    }
  } catch (e) {
    return { matches, error: e.message }
  }
  return { matches, error: '' }
})

const highlighted = computed(() => {
  const ms = result.value.matches.filter((m) => m.text.length > 0)
  if (!ms.length) return esc(text.value)
  let out = ''
  let last = 0
  ms.slice().sort((a, b) => a.index - b.index).forEach((m) => {
    if (m.index < last) return
    out += esc(text.value.slice(last, m.index)) + '<mark>' + esc(m.text) + '</mark>'
    last = m.index + m.text.length
  })
  return out + esc(text.value.slice(last))
})
</script>

<template>
  <div>
    <div class="tool-row" style="margin-bottom:12px">
      <input v-model="pattern" class="tin" style="flex:1;min-width:220px;font-family:Consolas,monospace" placeholder="正则表达式，例如 \d+" spellcheck="false" />
      <input v-model="flags" class="tin" style="width:80px;font-family:Consolas,monospace" placeholder="flags" spellcheck="false" title="修饰符，如 g / gi / gm" />
    </div>
    <div class="tool-field">
      <label>测试文本</label>
      <textarea v-model="text" spellcheck="false"></textarea>
    </div>
    <span v-if="result.error" class="tp-msg err">✗ {{ result.error }}</span>
    <template v-else>
      <span class="tp-msg ok">✓ 共匹配到 {{ result.matches.length }} 处</span>
      <div class="tool-out regex-text" style="margin-top:10px" v-html="highlighted"></div>
      <div v-if="result.matches.length" class="tool-out" style="margin-top:10px;font-size:12.5px">
        <div v-for="(m, i) in result.matches.slice(0, 30)" :key="i">
          #{{ i + 1 }} 位置 {{ m.index }}：{{ m.text || '(空匹配)' }}
          <span v-if="m.groups.length" style="color:var(--text-secondary)"> 分组：{{ m.groups.join(' , ') }}</span>
        </div>
        <div v-if="result.matches.length > 30" style="color:var(--text-muted)">…仅展示前 30 条</div>
      </div>
    </template>
  </div>
</template>
