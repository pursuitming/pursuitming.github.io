<script setup>
import { ref, onMounted } from 'vue'

const count = ref(5)
const list = ref([])
const msg = ref('')

function uuid() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

function gen() {
  const n = Math.min(50, Math.max(1, parseInt(count.value, 10) || 1))
  count.value = n
  list.value = Array.from({ length: n }, uuid)
  msg.value = ''
}

function copyAll() {
  if (!list.value.length) return
  const txt = list.value.join('\n')
  const done = () => { msg.value = '✓ 已复制全部 ' + list.value.length + ' 个 UUID' }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(done, () => { msg.value = '复制失败，请手动复制' })
  }
}

onMounted(gen)
</script>

<template>
  <div>
    <div class="tp-actions" style="margin-bottom:12px">
      <label style="font-size:13.5px;font-weight:800;color:var(--text-secondary)">数量</label>
      <input v-model.number="count" class="tin" type="number" min="1" max="50" style="width:88px" />
      <button class="btn btn-sm" @click="gen">生成 UUID</button>
      <button class="btn btn-ghost btn-sm" @click="copyAll">复制全部</button>
      <span class="tp-msg ok">{{ msg }}</span>
    </div>
    <div class="tool-out" style="font-size:13px;line-height:1.9">{{ list.join('\n') }}</div>
  </div>
</template>
