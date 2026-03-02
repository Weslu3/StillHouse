import { createRouter, createWebHistory } from 'vue-router'
// Adjust these paths if your files are in 'components' instead of 'views'
import Login from '../views/Login.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  // We keep this empty for now because your Dashboard is handled in App.vue
  {
    path: '/',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router