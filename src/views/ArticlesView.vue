<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHead from '../components/PageHead.vue'
import ArticleCard from '../components/ArticleCard.vue'
import { articles, allTags } from '../utils/posts'

const route = useRoute()
const router = useRouter()

const tags = computed(() => ['全部'].concat(allTags()))
const activeTag = computed(() => (route.query.tag ? String(route.query.tag) : '全部'))
const list = computed(() => {
  if (activeTag.value === '全部') return articles
  return articles.filter((a) => a.tags.includes(activeTag.value))
})

function pick(tag) {
  router.push({ path: '/articles', query: tag === '全部' ? {} : { tag } })
}
</script>

<template>
  <section class="page">
    <PageHead
      en="ARTICLES"
      title="文章列表"
      :desc="`记录学习笔记、踩坑经历和项目实践，共 ${articles.length} 篇。`"
      :seed="31"
      variant="meadow"
    />
    <div class="filter-bar">
      <span class="f-label">TAG</span>
      <button
        v-for="t in tags"
        :key="t"
        class="chip"
        :class="{ active: t === activeTag }"
        @click="pick(t)"
      >{{ t }}</button>
    </div>
    <div v-if="list.length" class="art-list">
      <ArticleCard v-for="(a, i) in list" :key="a.slug" :article="a" :index="i" row />
    </div>
    <div v-else class="card empty-tip">「{{ activeTag }}」标签下还没有文章，换个标签看看？</div>
  </section>
</template>
