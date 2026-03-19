<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import slide1 from '@/assets/1.jpg'
import slide2 from '@/assets/2.jpg'
import slide3 from '@/assets/3.jpg'
import { merchants as merchantsData } from '@/data/merchants'
import { articles as articlesData } from '@/data/articles'
import { calcDisplayedRating, useRatingsStore } from '@/stores/ratings'

const router = useRouter()
const ratings = useRatingsStore()

const slides = [
  { title: '新鲜直达 · 今日好蛋', subtitle: '产地直供，48小时内到家', img: slide1 },
  { title: '热门商户 · 限时推荐', subtitle: '买蛋更安心，吃蛋更科学', img: slide2 },
  { title: '营养计算器上线', subtitle: '测测您每天该吃几个鸡蛋', img: slide3 },
]

const currentSlide = ref(0)
let timer = null

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

onMounted(() => {
  timer = window.setInterval(nextSlide, 3500)
})

onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})

const merchants = merchantsData.map(({ id, name, tag, baseRating, baseRatingCount }) => ({
  id,
  name,
  tag,
  baseRating,
  baseRatingCount,
}))

const merchantRatingText = (m) => {
  const my = ratings.myRatings[String(m.id)] || 0
  const r = calcDisplayedRating({
    baseRating: m.baseRating,
    baseRatingCount: m.baseRatingCount,
    myRating: my,
  })
  const c = m.baseRatingCount + (my ? 1 : 0)
  return `${r.toFixed(1)}（${c}）`
}

const articles = articlesData

const showCalc = ref(false)
const form = ref({
  gender: 'male',
  age: 28,
  weightKg: 65,
  activity: 'normal',
  pregnant: false,
})

const eggsPerDay = computed(() => {
  // 简化规则：用体重 + 活动系数估算蛋白需求，再折算鸡蛋数（1个蛋≈6g蛋白）
  const w = Number(form.value.weightKg) || 0
  const activityFactor = form.value.activity === 'low' ? 0.9 : form.value.activity === 'high' ? 1.3 : 1.1
  const baseProtein = w * activityFactor
  const pregnancyBonus = form.value.pregnant ? 12 : 0
  const proteinNeed = baseProtein + pregnancyBonus
  const eggs = Math.max(1, Math.min(6, Math.round(proteinNeed / 18))) // 约 3 个蛋=18g 蛋白
  return eggs
})

const openCalculator = () => {
  showCalc.value = true
}

const goCalculatorPage = () => {
  router.push('/calculator')
}
</script>

<template>
  <div class="page">
    <section class="card carousel" aria-label="首页轮播图">
      <div class="carousel-inner">
        <div class="carousel-slide">
          <img class="carousel-img" :src="slides[currentSlide].img" alt="首页轮播图" />
          <div class="carousel-overlay" aria-hidden="true" />
          <div class="carousel-text">
            <div class="carousel-title">{{ slides[currentSlide].title }}</div>
            <div class="carousel-subtitle">{{ slides[currentSlide].subtitle }}</div>
          </div>
        </div>
      </div>
      <div class="dots" aria-hidden="true">
        <span
          v-for="(_, i) in slides"
          :key="i"
          class="dot"
          :class="{ active: i === currentSlide }"
        />
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-title">🔥 热门商户推荐</div>
        <button class="link" type="button" @click="router.push('/merchants')">更多→</button>
      </div>

      <div class="merchant-grid">
        <button
          v-for="m in merchants"
          :key="m.id"
          class="merchant-card"
          type="button"
          @click="router.push(`/merchants/${m.id}`)"
        >
          <div class="merchant-avatar">👨‍🌾</div>
          <div class="merchant-name">{{ m.name }}</div>
          <div class="merchant-tag">{{ m.tag }}</div>
          <div class="merchant-rating">⭐ {{ merchantRatingText(m) }}</div>
        </button>
      </div>
    </section>

    <section class="section">
      <button class="card calc-card" type="button" @click="openCalculator">
        <div class="calc-title">🧮 营养计算器：测测您每天该吃几个鸡蛋？</div>
        <div class="calc-cta">立即计算 &gt;&gt;</div>
      </button>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-title">📚 营养科普</div>
        <button class="link" type="button" @click="router.push('/calculator')">更多→</button>
      </div>

      <div class="article-list">
        <button
          v-for="a in articles"
          :key="a.id"
          class="article"
          type="button"
          @click="router.push(`/articles/${a.id}`)"
        >
          <div class="article-title">📄 {{ a.title }}</div>
          <div class="article-meta">👀 {{ a.reads }} 阅读　⏰ {{ a.time }}</div>
        </button>
      </div>
    </section>

    <Teleport to="body">
      <div v-if="showCalc" class="modal-mask" role="dialog" aria-modal="true">
        <div class="modal">
          <div class="modal-head">
            <div class="modal-title">营养计算器</div>
            <button class="icon-btn" type="button" @click="showCalc = false">✕</button>
          </div>

          <div class="modal-body">
            <div class="form-grid">
              <label class="field">
                <div class="label">性别</div>
                <select v-model="form.gender" class="control">
                  <option value="male">男</option>
                  <option value="female">女</option>
                </select>
              </label>

              <label class="field">
                <div class="label">年龄</div>
                <input v-model.number="form.age" class="control" type="number" min="1" max="120" />
              </label>

              <label class="field">
                <div class="label">体重(kg)</div>
                <input v-model.number="form.weightKg" class="control" type="number" min="20" max="200" />
              </label>

              <label class="field">
                <div class="label">活动强度</div>
                <select v-model="form.activity" class="control">
                  <option value="low">较少</option>
                  <option value="normal">一般</option>
                  <option value="high">较高</option>
                </select>
              </label>

              <label v-if="form.gender === 'female'" class="field checkbox">
                <input v-model="form.pregnant" type="checkbox" />
                <div>孕期/哺乳期</div>
              </label>
            </div>

            <div class="result">
              建议：<span class="eggs">{{ eggsPerDay }}</span> 个/天
              <span class="hint">（仅为简化估算，供参考）</span>
            </div>
          </div>

          <div class="modal-foot">
            <button class="btn ghost" type="button" @click="showCalc = false">关闭</button>
            <button class="btn" type="button" @click="goCalculatorPage">去计算器页</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2px;
}

.section-title {
  font-weight: 700;
  color: #1f2937;
}

.link {
  background: transparent;
  border: 0;
  color: #6b7280;
  cursor: pointer;
  font-size: 13px;
}

.card {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 14px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}

.carousel {
  position: relative;
  overflow: hidden;
  padding: 0;
  height: 300px;
}

.carousel-inner {
  height: 100%;
}

.carousel-slide {
  position: relative;
  height: 100%;
}

.carousel-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.carousel-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.18) 55%, rgba(0, 0, 0, 0.05) 100%);
}

.carousel-text {
  position: absolute;
  left: 16px;
  bottom: 18px;
  right: 16px;
}

.carousel-title {
  font-size: 18px;
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
}

.carousel-subtitle {
  margin-top: 6px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 13px;
  text-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
}

.dots {
  display: flex;
  gap: 6px;
  position: absolute;
  right: 12px;
  bottom: 10px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: rgba(17, 24, 39, 0.22);
}
.dot.active {
  background: rgba(17, 24, 39, 0.72);
}

.merchant-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.merchant-card {
  text-align: left;
  padding: 12px 10px;
  border-radius: 14px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  background: #fff;
  cursor: pointer;
}

.merchant-avatar {
  font-size: 20px;
}

.merchant-name {
  margin-top: 6px;
  font-weight: 800;
  color: #111827;
}

.merchant-tag {
  margin-top: 2px;
  font-size: 12px;
  color: #6b7280;
}

.merchant-rating {
  margin-top: 6px;
  font-size: 12px;
  color: #111827;
  font-weight: 800;
}

.calc-card {
  width: 100%;
  text-align: left;
  padding: 14px 14px;
  cursor: pointer;
  background: linear-gradient(135deg, #ecfeff 0%, #f0f9ff 45%, #eef2ff 100%);
}

.calc-title {
  font-weight: 800;
  color: #0f172a;
}

.calc-cta {
  margin-top: 8px;
  display: inline-block;
  font-weight: 700;
  color: #2563eb;
}

.article-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.article {
  text-align: left;
  padding: 12px 12px;
  border-radius: 14px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  background: #fff;
  cursor: pointer;
}

.article-title {
  font-weight: 800;
  color: #111827;
}

.article-meta {
  margin-top: 4px;
  font-size: 12px;
  color: #6b7280;
}

.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: grid;
  place-items: center;
  padding: 18px;
  z-index: 50;
}

.modal {
  width: min(520px, 100%);
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
}

.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 14px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.modal-title {
  font-weight: 900;
  color: #111827;
}

.icon-btn {
  border: 0;
  background: transparent;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
  padding: 6px 8px;
}

.modal-body {
  padding: 14px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field.checkbox {
  grid-column: 1 / -1;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  margin-top: 4px;
}

.label {
  font-size: 12px;
  color: #6b7280;
  font-weight: 700;
}

.control {
  border: 1px solid rgba(0, 0, 0, 0.14);
  border-radius: 12px;
  padding: 10px 10px;
  outline: none;
}

.result {
  margin-top: 12px;
  padding: 12px 12px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid rgba(0, 0, 0, 0.06);
  font-weight: 800;
  color: #0f172a;
}

.eggs {
  font-size: 20px;
  padding: 0 4px;
}

.hint {
  margin-left: 6px;
  font-size: 12px;
  color: #6b7280;
  font-weight: 600;
}

.modal-foot {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 14px;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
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
</style>

