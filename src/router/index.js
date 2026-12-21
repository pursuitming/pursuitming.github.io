import { createRouter, createWebHistory } from 'vue-router'
import { site } from '../data/site'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue'), meta: { title: '主页' } },
  { path: '/articles', name: 'articles', component: () => import('../views/ArticlesView.vue'), meta: { title: '文章' } },
  { path: '/article/:slug', name: 'article', component: () => import('../views/ArticleView.vue'), meta: { title: '文章详情' } },
  { path: '/projects', name: 'projects', component: () => import('../views/ProjectsView.vue'), meta: { title: '项目' } },
  { path: '/friends', name: 'friends', component: () => import('../views/FriendsView.vue'), meta: { title: '友链' } },
  { path: '/tools', name: 'tools', component: () => import('../views/ToolsView.vue'), meta: { title: '工具集' } },
  { path: '/about', name: 'about', component: () => import('../views/AboutView.vue'), meta: { title: '关于我' } },
  { path: '/studio', name: 'studio', component: () => import('../views/StudioView.vue'), meta: { title: '写作台' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue'), meta: { title: '页面不存在' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = `${to.meta.title || '主页'} · ${site.name}`
})

export default router
