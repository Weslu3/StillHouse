import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // <--- ADD THIS

const app = createApp(App)

app.use(router) // <--- ADD THIS

app.mount('#app')