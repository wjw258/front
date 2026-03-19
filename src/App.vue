<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const auth = useAuthStore()
const cartText = computed(() => `(${cart.count})`)
const authText = computed(() => (auth.isAuthed ? auth.displayName : '请先登录'))

const isActive = (path) => route.path === path

const goCart = () => {
  if (!auth.isAuthed) {
    window.alert('请先登录后再查看购物车')
    router.push({ path: '/login', query: { redirect: '/cart' } })
    return
  }
  router.push('/cart')
}
</script>

<template>
  <div class="app">
    <header class="header">
      <div class="topline">
        <div class="topline-inner">
          <RouterLink class="toplink login" :to="auth.isAuthed ? '/me' : '/login'">{{ authText }}</RouterLink>
          <div class="toplinks">
            <a class="toplink" href="javascript:void(0)">帮助中心</a>
            <span class="sep">|</span>
            <a class="toplink" href="javascript:void(0)">关于我们</a>
          </div>
        </div>
      </div>

      <div class="navline">
        <div class="nav-inner">
          <RouterLink class="logo" to="/">
            <div class="logo-mark">🥚</div>
            <div class="logo-text">
              <div class="logo-name">蛋源</div>
              <div class="logo-sub">富硒 · 新鲜 · 可追溯</div>
            </div>
          </RouterLink>

          <nav class="nav" aria-label="主导航">
            <RouterLink class="nav-item" :class="{ active: isActive('/') }" to="/">首页</RouterLink>
            <RouterLink class="nav-item" :class="{ active: isActive('/merchants') }" to="/merchants">商家</RouterLink>
            <RouterLink class="nav-item" :class="{ active: isActive('/calculator') }" to="/calculator">营养</RouterLink>
            <RouterLink class="nav-item" :class="{ active: isActive('/articles/1') }" to="/articles/1">科普</RouterLink>
          </nav>

          <div class="actions">
            <div class="search">
              <span class="search-ico">🔍</span>
              <input class="search-input" placeholder="搜一搜" />
            </div>

            <button class="cart" type="button" @click="goCart" :title="auth.isAuthed ? '购物车' : '请先登录'">
              <span class="cart-ico">🛒</span>
              <span class="cart-badge" v-if="cart.count">{{ cartText }}</span>
            </button>

            <button class="me" type="button" @click="auth.isAuthed ? router.push('/me') : router.push('/login')">
              👤
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: #f6f7fb;
}

.header {
  position: sticky;
  top: 0;
  z-index: 10;
}

.topline {
  background: #2f2f2f;
  color: rgba(255, 255, 255, 0.9);
  font-size: 12px;
}

.topline-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 6px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.toplinks {
  display: flex;
  align-items: center;
  gap: 10px;
}

.toplink {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
}

.toplink.login {
  font-weight: 900;
}

.sep {
  opacity: 0.6;
}

.navline {
  background: #ffffff;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
}

.nav-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 10px 14px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 18px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.logo-mark {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: #ecfeff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  font-size: 20px;
}

.logo-name {
  font-weight: 1000;
  color: #111827;
  line-height: 1.1;
}

.logo-sub {
  font-size: 12px;
  color: #6b7280;
  font-weight: 700;
  margin-top: 2px;
}

.nav {
  display: flex;
  align-items: center;
  gap: 18px;
  justify-content: center;
}

.nav-item {
  color: #111827;
  text-decoration: none;
  font-weight: 900;
  padding: 8px 2px;
  border-bottom: 2px solid transparent;
}

.nav-item.active {
  border-bottom-color: #22c55e;
}

.actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.search {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 999px;
  padding: 8px 12px;
  background: #fff;
  min-width: 220px;
}

.search-ico {
  font-size: 14px;
  opacity: 0.8;
}

.search-input {
  border: 0;
  outline: none;
  width: 100%;
}

.cart {
  position: relative;
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: #fff;
  border-radius: 12px;
  width: 44px;
  height: 44px;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.cart-ico {
  font-size: 18px;
}

.cart-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  background: #ef4444;
  color: #fff;
  font-size: 12px;
  font-weight: 900;
  border-radius: 999px;
  padding: 2px 6px;
  border: 2px solid #fff;
}

.me {
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: #fff;
  border-radius: 12px;
  width: 44px;
  height: 44px;
  cursor: pointer;
  display: grid;
  place-items: center;
  font-weight: 900;
}

.content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 14px;
}
</style>