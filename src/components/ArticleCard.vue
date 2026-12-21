<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { pixelScene } from '../utils/pixel'
import { formatDate } from '../utils/posts'

const props = defineProps({
  article: { type: Object, required: true },
  index: { type: Number, default: 0 },
  row: { type: Boolean, default: false }
})

const router = useRouter()
const cover = computed(() => pixelScene(props.article.seed, props.article.variant))
const no = computed(() => '#' + String(props.index + 1).padStart(2, '0'))

function open() {
  router.push('/article/' + props.article.slug)
}
</script>

<template>
  <article class="card card-hover" :class="row ? 'art-row' : 'art-card'" @click="open">
    <div class="art-cover">
      <span v-html="cover"></span>
      <span class="art-no">{{ no }}</span>
    </div>
    <div class="art-body">
      <div class="art-meta">
        <span>{{ formatDate(article.date) }}</span><span class="dot"></span><span>{{ article.read }} MIN READ</span>
      </div>
      <h3 class="art-title">{{ article.title }}</h3>
      <p class="art-excerpt">{{ article.excerpt }}</p>
      <div class="art-foot">
        <div class="art-tags">
          <span v-for="t in article.tags" :key="t" class="pill">{{ t }}</span>
        </div>
        <span class="art-read">READ →</span>
      </div>
    </div>
  </article>
</template>
