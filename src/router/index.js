import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import MerchantsView from '@/views/MerchantsView.vue'
import MerchantDetailView from '@/views/MerchantDetailView.vue'
import CalculatorView from '@/views/CalculatorView.vue'
import CartView from '@/views/CartView.vue'
import ArticleDetailView from '@/views/ArticleDetailView.vue'
import LoginView from '@/views/LoginView.vue'
import ProfileView from '@/views/ProfileView.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/merchants', name: 'merchants', component: MerchantsView },
    { path: '/merchants/:id', name: 'merchant-detail', component: MerchantDetailView },
    { path: '/calculator', name: 'calculator', component: CalculatorView },
    { path: '/cart', name: 'cart', component: CartView },
    { path: '/articles/:id', name: 'article-detail', component: ArticleDetailView },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/me', name: 'me', component: ProfileView },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.path === '/cart' && !auth.isAuthed) {
    window.alert('请先登录后再查看购物车')
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  if (to.path === '/me' && !auth.isAuthed) {
    window.alert('请先登录后再进入个人中心')
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  return true
})

export default router
