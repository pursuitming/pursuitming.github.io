<script setup>
import { ref } from 'vue'

const input = ref('')
const output = ref('')
const msg = ref('')

function encode() {
  try {
    const bytes = new TextEncoder().encode(input.value)
    let bin = ''
    bytes.forEach((b) => { bin += String.fromCharCode(b) })
    output.value = btoa(bin)
    msg.value = '✓ 编码成功'
  } catch (e) {
    output.value = ''
    msg.value = '✗ 编码失败：' + e.message
  }
}

function decode() {
  try {
    const bin = atob(input.value.replace(/\s+/g, ''))
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
    output.value = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    msg.value = '✓ 解码成功'
  } catch (e) {
    output.value = ''
    msg.value = '✗ 解码失败：不是合法的 Base64 或 UTF-8 文本'
  }
}

function swap() {
  const t = input.value
  input.value = output.value
  output.value = t
}
</script>

<template>
  <div>
    <div class="tool-field">
      <label>原文 / Base64</label>
      <textarea v-model="input" spellcheck="false" placeholder="输入要编码的文本，或粘贴 Base64 字符串…"></textarea>
    </div>
    <div class="tp-actions">
      <button class="btn btn-sm" @click="encode">编码为 Base64</button>
      <button class="btn btn-ghost btn-sm" @click="decode">解码为文本</button>
      <button class="btn btn-ghost btn-sm" @click="swap">互换结果</button>
      <span class="tp-msg" :class="msg.startsWith('✓') ? 'ok' : 'err'">{{ msg }}</span>
    </div>
    <textarea v-model="output" readonly spellcheck="false" style="margin-top:12px" placeholder="结果会显示在这里…"></textarea>
  </div>
</template>
