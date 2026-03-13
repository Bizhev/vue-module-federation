import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: () => import('./pages/ProductsPage.vue'),
    },
    {
      path: '/users',
      component: () => import('./pages/UsersPage.vue'),
    },
  ],
})

createApp(App).use(createPinia()).use(router).mount('#app')
