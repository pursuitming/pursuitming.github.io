<script setup>
import { ref } from 'vue'

const input = ref('')
const output = ref('')
const msg = ref('')
const msgOk = ref(true)

function setMsg(t, ok) {
  msg.value = t
  msgOk.value = ok
}

function format() {
  try {
    output.value = JSON.stringify(JSON.parse(input.value), null, 2)
    setMsg('✓ 格式化成功', true)
  } catch (e) {
    output.value = ''
    setMsg('✗ ' + e.message, false)
  }
}

function minify() {
  try {
    output.value = JSON.stringify(JSON.parse(input.value))
    setMsg(`✓ 已压缩，共 ${output.value.length} 字符`, true)
  } catch (e) {
    output.value = ''
    setMsg('✗ ' + e.message, false)
  }
}

function clear() {
  input.value = ''
  output.value = ''
  msg.value = ''
}

function copy() {
  if (!output.value) return setMsg('没有可复制的内容', false)
  const done = () => setMsg('✓ 已复制', true)
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(output.value).then(done, () => setMsg('复制失败，请手动复制', false))
  }
}
</script>

<template>
  <div>
    <textarea v-model="input" spellcheck="false" placeholder='在这里粘贴 JSON，例如：{"name":"pixel","tags":["vue","pixel"]}'></textarea>
    <div class="tp-actions">
      <button class="btn btn-sm" @click="format">格式化</button>
      <button class="btn btn-ghost btn-sm" @click="minify">压缩</button>
      <button class="btn btn-ghost btn-sm" @click="clear">清空</button>
      <button class="btn btn-ghost btn-sm" @click="copy">复制结果</button>
      <span class="tp-msg" :class="msgOk ? 'ok' : 'err'">{{ msg }}</span>
    </div>
    <textarea v-model="output" readonly spellcheck="false" style="margin-top:12px" placeholder="输出结果会显示在这里…"></textarea>
  </div>
</template>
