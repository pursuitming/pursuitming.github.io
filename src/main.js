import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/base.css'
import './styles/hero.css'
import './styles/detail.css'
import './styles/misc.css'
import './styles/mario.css'
import './styles/studio.css'

createApp(App).use(router).mount('#app')
