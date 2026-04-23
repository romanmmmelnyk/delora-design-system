import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'lenis/dist/lenis.css'
import './styles/scroll-reveal.css'
import { initLenis } from './lenisScroll.js'

createApp(App).use(router).mount('#app')
initLenis()



