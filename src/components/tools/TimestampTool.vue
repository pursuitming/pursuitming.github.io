<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const now = ref(Math.floor(Date.now() / 1000))
let timer = null
onMounted(() => { timer = setInterval(() => { now.value = Math.floor(Date.now() / 1000) }, 1000) })
onBeforeUnmount(() => clearInterval(timer))

const tsInput = ref('')
const tsOut = ref('')
const tsMsg = ref('')

function tsToDate() {
  const raw = tsInput.value.trim()
  if (!/^\d{10,13}$/.test(raw)) {
    tsOut.value = ''
    tsMsg.value = '请输入 10 位（秒）或 13 位（毫秒）数字时间戳'
    return
  }
  const ms = raw.length === 13 ? Number(raw) : Number(raw) * 1000
  const d = new Date(ms)
  if (isNaN(d.getTime())) {
    tsOut.value = ''
    tsMsg.value = '无法解析该时间戳'
    return
  }
  const p = (n) => String(n).padStart(2, '0')
  const local = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
  tsOut.value = `本地时间：${local}\nISO 8601：${d.toISOString()}\nUTC 时间：${d.toUTCString()}`
  tsMsg.value = '✓ 转换成功'
}

const dtInput = ref('')
const dtOut = ref('')
const dtMsg = ref('')

function dateToTs() {
  if (!dtInput.value) {
    dtOut.value = ''
    dtMsg.value = '请先选择日期时间'
    return
  }
  const ms = new Date(dtInput.value).getTime()
  if (isNaN(ms)) {
    dtOut.value = ''
    dtMsg.value = '无法解析该时间'
    return
  }
  dtOut.value = `秒（10 位）：${Math.floor(ms / 1000)}\n毫秒（13 位）：${ms}`
  dtMsg.value = '✓ 转换成功'
}
</script>

<template>
  <div>
    <div class="tool-row" style="margin-bottom:16px">
      <span style="font-size:13.5px;font-weight:800;color:var(--text-secondary)">当前时间戳</span>
      <span class="tool-out" style="min-height:0;padding:6px 12px;font-size:15px">{{ now }}</span>
      <span class="tool-out" style="min-height:0;padding:6px 12px">{{ now * 1000 }}</span>
      <span style="font-size:12px;color:var(--text-muted)">秒 / 毫秒</span>
    </div>
    <div class="tool-field">
      <label>时间戳 → 日期时间</label>
      <div class="tool-row">
        <input v-model="tsInput" class="tin" style="flex:1;min-width:200px" placeholder="例如 1797504000 或 1797504000000" @keyup.enter="tsToDate" />
        <button class="btn btn-sm" @click="tsToDate">转换</button>
      </div>
      <span class="tp-msg" :class="tsMsg.startsWith('✓') ? 'ok' : 'err'">{{ tsMsg }}</span>
      <div v-if="tsOut" class="tool-out">{{ tsOut }}</div>
    </div>
    <div class="tool-field" style="margin-bottom:0">
      <label>日期时间 → 时间戳</label>
      <div class="tool-row">
        <input v-model="dtInput" class="tin" type="datetime-local" step="1" />
        <button class="btn btn-sm" @click="dateToTs">转换</button>
      </div>
      <span class="tp-msg" :class="dtMsg.startsWith('✓') ? 'ok' : 'err'">{{ dtMsg }}</span>
      <div v-if="dtOut" class="tool-out">{{ dtOut }}</div>
    </div>
  </div>
</template>
