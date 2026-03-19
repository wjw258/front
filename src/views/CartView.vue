<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const cart = useCartStore()
const router = useRouter()
const auth = useAuthStore()

const formattedTotal = computed(() => `¥${cart.total.toFixed(2)}`)
</script>

<template>
  <div class="page">
    <div class="title">购物车</div>

    <div v-if="!auth.isAuthed" class="card">
      <div class="tip-title">请先登录</div>
      <div class="tip-desc">登录后可查看购物车、下单与查看订单。</div>
      <div class="actions">
        <button class="btn" type="button" @click="router.push('/login')">去登录</button>
      </div>
    </div>

    <div v-else class="card">
      <div v-if="cart.list.length === 0" class="empty">
        <div class="empty-title">购物车还是空的</div>
        <button class="btn" type="button" @click="router.push('/merchants')">去逛逛</button>
      </div>

      <div v-else class="list">
        <div v-for="it in cart.list" :key="it.merchantId" class="item">
          <img v-if="it.image" class="thumb" :src="it.image" :alt="it.name" />
          <div class="info">
            <div class="name">{{ it.name }}</div>
            <div class="meta">{{ it.tag }} · {{ it.unitLabel }}</div>
            <div class="price">¥{{ it.unitPrice.toFixed(1) }}</div>
          </div>

          <div class="qty">
            <button class="qty-btn" type="button" @click="cart.setQty(it.merchantId, it.qty - 1)">-</button>
            <div class="qty-num">{{ it.qty }}</div>
            <button class="qty-btn" type="button" @click="cart.setQty(it.merchantId, it.qty + 1)">+</button>
          </div>

          <button class="remove" type="button" @click="cart.removeItem(it.merchantId)">移除</button>
        </div>

        <div class="footer">
          <div class="total">
            合计 <span class="money">{{ formattedTotal }}</span>
          </div>
          <div class="footer-actions">
            <button class="btn ghost" type="button" @click="cart.clear()">清空</button>
            <button class="btn" type="button">去结算</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.title {
  font-size: 18px;
  font-weight: 900;
  color: #111827;
}

.card {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 14px;
  padding: 14px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}

.tip-title {
  font-weight: 900;
  color: #111827;
}

.tip-desc {
  margin-top: 6px;
  color: #6b7280;
  font-weight: 700;
  font-size: 13px;
}

.empty {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.empty-title {
  font-weight: 900;
  color: #111827;
}

.btn {
  border: 0;
  border-radius: 12px;
  padding: 10px 12px;
  background: #111827;
  color: #fff;
  cursor: pointer;
  font-weight: 800;
}

.btn.ghost {
  background: transparent;
  color: #111827;
  border: 1px solid rgba(0, 0, 0, 0.14);
}

.list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item {
  display: grid;
  grid-template-columns: 64px 1fr auto auto;
  gap: 12px;
  align-items: center;
  padding: 10px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 14px;
  background: #fff;
}

.thumb {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  object-fit: cover;
}

.info {
  min-width: 0;
}

.name {
  font-weight: 900;
  color: #111827;
}

.meta {
  margin-top: 4px;
  font-size: 12px;
  color: #6b7280;
  font-weight: 700;
}

.price {
  margin-top: 6px;
  font-weight: 900;
  color: #0f172a;
  font-size: 13px;
}

.qty {
  display: grid;
  grid-template-columns: 34px 34px 34px;
  align-items: center;
  justify-items: center;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 12px;
  overflow: hidden;
}

.qty-btn {
  border: 0;
  background: #f8fafc;
  cursor: pointer;
  width: 34px;
  height: 34px;
  font-weight: 900;
}

.qty-num {
  font-weight: 900;
  color: #111827;
}

.remove {
  border: 0;
  background: transparent;
  cursor: pointer;
  color: #dc2626;
  font-weight: 900;
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-top: 4px;
}

.total {
  font-weight: 900;
  color: #111827;
}

.money {
  margin-left: 6px;
  color: #111827;
}

.footer-actions {
  display: flex;
  gap: 10px;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}
</style>

