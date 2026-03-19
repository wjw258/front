<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getArticleById } from '@/data/articles'

const route = useRoute()
const router = useRouter()

const article = computed(() => getArticleById(route.params.id))
</script>

<template>
  <div class="page">
    <div class="head">
      <button class="back" type="button" @click="router.back()">← 返回</button>
      <div class="title">文章详情</div>
      <div class="spacer" />
    </div>

    <div v-if="article" class="card">
      <div class="meta">
        <div class="article-title">📄 {{ article.title }}</div>
        <div class="sub">👀 {{ article.reads }} 阅读　⏰ {{ article.time }}</div>
      </div>

      <div class="content">
        <p v-for="(p, idx) in article.content" :key="idx" class="p">
          {{ p }}
        </p>
      </div>
    </div>

    <div v-else class="empty">
      <div class="empty-title">未找到该文章</div>
      <button class="btn" type="button" @click="router.push('/')">返回首页</button>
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

.meta {
  padding: 14px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  background: #fffbeb;
}

.article-title {
  font-weight: 900;
  color: #111827;
  font-size: 18px;
}

.sub {
  margin-top: 6px;
  color: #6b7280;
  font-size: 12px;
  font-weight: 700;
}

.content {
  padding: 14px;
}

.p {
  margin: 0 0 10px;
  color: #111827;
  font-weight: 650;
  line-height: 1.85;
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

.btn {
  border: 0;
  border-radius: 12px;
  padding: 10px 12px;
  background: #111827;
  color: #fff;
  cursor: pointer;
  font-weight: 800;
}
</style>

