<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { articles, formatDate } from '../utils/posts'
import { icon } from '../utils/pixel'
import { searchOpen } from '../utils/ui'

const router = useRouter()
const keyword = ref('')
const inputEl = ref(null)

const results = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  if (!kw) return articles
  return articles.filter(
    (a) =>
      a.title.toLowerCase().includes(kw) ||
      a.excerpt.toLowerCase().includes(kw) ||
      a.tags.some((t) => t.toLowerCase().includes(kw))
  )
})

function close() {
  searchOpen.value = false
}

function go(slug) {
  close()
  router.push('/article/' + slug)
}

watch(searchOpen, (open) => {
  if (open) {
    keyword.value = ''
    nextTick(() => inputEl.value && inputEl.value.focus())
  }
})

function onKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchOpen.value = !searchOpen.value
  } else if (e.key === 'Escape') {
    close()
  } else if (e.key === 'Enter' && searchOpen.value && results.value.length) {
    go(results.value[0].slug)
  }
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div v-if="searchOpen" class="overlay show" @click.self="close">
    <div class="search-box card">
      <div class="search-input-row">
        <span v-html="icon('search', 18)"></span>
        <input ref="inputEl" v-model="keyword" type="text" placeholder="输入关键词搜索文章…" autocomplete="off" />
        <kbd>ESC</kbd>
      </div>
      <div class="search-results">
        <template v-if="results.length">
          <div v-for="a in results" :key="a.slug" class="sr-item" @click="go(a.slug)">
            <span style="color:var(--accent)" v-html="icon('articles', 16)"></span>
            <div>
              <div class="sr-t">{{ a.title }}</div>
              <div class="sr-d">{{ a.tags.join(' · ') }} · {{ formatDate(a.date) }}</div>
            </div>
            <span class="sr-k">{{ a.read }} MIN</span>
          </div>
        </template>
        <div v-else class="sr-empty">没有找到相关文章，换个关键词试试…</div>
      </div>
    </div>
  </div>
</template>
