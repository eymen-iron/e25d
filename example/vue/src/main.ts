import { createApp } from 'vue'
import { e25d } from 'e25d'
import './style.css'
import App from './App.vue'
import router from './router'

e25d.storage(e25d.localStorage())

createApp(App).use(router).mount('#app')
