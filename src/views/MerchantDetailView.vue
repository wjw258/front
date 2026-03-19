<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getMerchantById } from '@/data/merchants'
import { useCartStore } from '@/stores/cart'
import { calcDisplayedRating, useRatingsStore } from '@/stores/ratings'
import { useFavoritesStore } from '@/stores/favorites'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const ratings = useRatingsStore()
const favs = useFavoritesStore()

const merchant = computed(() => getMerchantById(route.params.id))

const myRating = computed(() => ratings.myRatings[String(route.params.id)] || 0)
const displayRating = computed(() => {
  if (!merchant.value) return 0
  return calcDisplayedRating({
    baseRating: merchant.value.baseRating,
    baseRatingCount: merchant.value.baseRatingCount,
    myRating: myRating.value,
  })
})

const displayRatingCount = computed(() => {
  if (!merchant.value) return 0
  return merchant.value.baseRatingCount + (myRating.value ? 1 : 0)
})

const setRating = (v) => {
  if (!merchant.value) return
  ratings.rate(merchant.value.id, v)
}

const isFav = computed(() => (merchant.value ? favs.isFav(merchant.value.id) : false))
const toggleFav = () => {
  if (!merchant.value) return
  favs.toggle(merchant.value.id)
}
</script>

<template>
  <div class="page">
    <div class="head">
      <button class="back" type="button" @click="router.back()">← 返回</button>
      <div class="title">商户详情</div>
      <div class="spacer" />
    </div>

    <div v-if="merchant" class="card">
      <div class="hero">
        <img class="hero-img" :src="merchant.images?.[0]" :alt="merchant.name" />
      </div>

      <div class="body">
        <div class="name-row">
          <div class="name">👨‍🌾 {{ merchant.name }}</div>
          <button class="fav" type="button" :class="{ on: isFav }" @click="toggleFav" :title="isFav ? '取消收藏' : '收藏'">
            ♥
          </button>
        </div>
        <div class="tag">{{ merchant.tag }}</div>
        <div class="rating">
          <div class="stars" aria-label="商户评分">
            <button
              v-for="n in 5"
              :key="n"
              class="star"
              type="button"
              :class="{ on: n <= Math.round(displayRating) }"
              @click="setRating(n)"
              :title="`打 ${n} 分`"
            >
              ★
            </button>
          </div>
          <div class="rating-text">{{ displayRating.toFixed(1) }}（{{ displayRatingCount }}）</div>
        </div>
        <div class="price">{{ merchant.price }}</div>

        <div class="info">
          <div class="row">
            <div class="label">地址</div>
            <div class="value">{{ merchant.address }}</div>
          </div>
          <div class="row">
            <div class="label">鸡场情况</div>
            <div class="value">{{ merchant.farmStatus }}</div>
          </div>
          <div class="row">
            <div class="label">介绍</div>
            <div class="value">{{ merchant.intro }}</div>
          </div>
        </div>
        <div class="vid">
          <video src=""controls>

          </video>
        </div>
        <div class="actions">
          <button class="btn ghost" type="button" @click="router.push('/merchants')">更多商户</button>
          <button class="btn" type="button" @click="cart.addItem(merchant.id, 1)">加入购物车</button>
        </div>
      </div>
    </div>

    <div v-else class="empty">
      <div class="empty-title">未找到该商户</div>
      <button class="btn" type="button" @click="router.push('/merchants')">返回商户列表</button>
    </div>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.head {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 10px;
}

.back {
  border: 0;
  background: transparent;
  cursor: pointer;
  font-weight: 900;
  color: #111827;
  padding: 6px 0;
}

.title {
  text-align: center;
  font-size: 18px;
  font-weight: 900;
  color: #111827;
}

.spacer {
  width: 48px;
}

.card {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.08);
}

.hero {
  height: 500px;
  background: #f3f4f6;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.body {
  padding: 14px;
}

.name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.name {
  font-weight: 900;
  font-size: 18px;
  color: #111827;
}

.fav {
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: #fff;
  cursor: pointer;
  border-radius: 999px;
  padding: 6px 10px;
  font-weight: 900;
  color: rgba(17, 24, 39, 0.35);
}

.fav.on {
  color: #ef4444;
  border-color: rgba(239, 68, 68, 0.35);
  background: #fff1f2;
}

.tag {
  margin-top: 4px;
  color: #6b7280;
  font-weight: 800;
  font-size: 13px;
}

.rating {
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.stars {
  display: flex;
  gap: 4px;
}

.star {
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 0;
  font-size: 16px;
  line-height: 1;
  color: rgba(17, 24, 39, 0.25);
}

.star.on {
  color: #f59e0b;
}

.rating-text {
  color: #6b7280;
  font-weight: 800;
  font-size: 13px;
}

.price {
  margin-top: 10px;
  font-weight: 900;
  color: #0f172a;
}

.info {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.row {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 10px;
}

.label {
  color: #6b7280;
  font-weight: 900;
  font-size: 13px;
}

.value {
  color: #111827;
  font-weight: 700;
  font-size: 13px;
  line-height: 1.7;
}

.actions {
  margin-top: 14px;
  display: flex;
  gap: 10px;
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

.empty {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.empty-title {
  font-weight: 900;
  color: #111827;
}
.vid{
  margin:20px 0
}
</style>

