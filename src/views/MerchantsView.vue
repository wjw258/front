<script setup>
import { computed, ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { merchants } from '@/data/merchants'
import { useRouter } from 'vue-router'
import { calcDisplayedRating, useRatingsStore } from '@/stores/ratings'
import { useFavoritesStore } from '@/stores/favorites'

const router = useRouter()
const cart = useCartStore()
const ratings = useRatingsStore()
const favs = useFavoritesStore()

const q = ref('')
const filtered = computed(() => {
  const s = q.value.trim()
  if (!s) return merchants
  return merchants.filter((m) => `${m.name}${m.tag}${m.desc}`.includes(s))
})

const ratingText = (m) => {
  const my = ratings.myRatings[String(m.id)] || 0
  const r = calcDisplayedRating({ baseRating: m.baseRating, baseRatingCount: m.baseRatingCount, myRating: my })
  const c = m.baseRatingCount + (my ? 1 : 0)
  return `${r.toFixed(1)}（${c}）`
}
</script>

<template>
  <div class="page">
    <div class="title">商户展示</div>

    <div class="search">
      <input v-model="q" class="search-input" placeholder="搜索商户/标签" />
      <div class="search-meta">收藏 {{ favs.count }}</div>
    </div>

    <div class="list">
      <button v-for="m in filtered" :key="m.id" class="item" type="button" @click="router.push(`/merchants/${m.id}`)">
        <div class="left">
          <div class="name">👨‍🌾 {{ m.name }}</div>
          <div class="desc">{{ m.desc }}</div>
          <div class="rating">⭐ {{ ratingText(m) }}</div>
          <div class="price">{{ m.price }}</div>
        </div>
        <div class="right">
          <button class="fav-btn" type="button" @click.stop="favs.toggle(m.id)">{{ favs.isFav(m.id) ? '已收藏' : '收藏' }}</button>
          <button class="btn" type="button" @click.stop="cart.addItem(m.id, 1)">加入购物车</button>
        </div>
      </button>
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

.search {
  display: flex;
  align-items: center;
  gap: 10px;
}

.search-input {
  flex: 1;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 12px;
  padding: 10px 12px;
  outline: none;
}

.search-meta {
  font-size: 12px;
  font-weight: 900;
  color: #6b7280;
  white-space: nowrap;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.item {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 14px;
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
  width: 100%;
  text-align: left;
  cursor: pointer;
}

.name {
  font-weight: 900;
  color: #111827;
}

.desc {
  margin-top: 4px;
  color: #6b7280;
  font-size: 13px;
}

.rating {
  margin-top: 6px;
  font-size: 12px;
  font-weight: 800;
  color: #111827;
}

.price {
  margin-top: 6px;
  font-weight: 800;
  color: #0f172a;
}

.btn {
  border: 0;
  border-radius: 12px;
  padding: 10px 12px;
  background: #111827;
  color: #fff;
  cursor: pointer;
  font-weight: 800;
  white-space: nowrap;
}

.fav-btn {
  border: 1px solid rgba(0, 0, 0, 0.14);
  border-radius: 12px;
  padding: 10px 12px;
  background: transparent;
  color: #111827;
  cursor: pointer;
  font-weight: 800;
  white-space: nowrap;
}
</style>

