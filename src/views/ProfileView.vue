<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useFavoritesStore } from '@/stores/favorites'
import { merchants } from '@/data/merchants'

const router = useRouter()
const auth = useAuthStore()
const favs = useFavoritesStore()

const favList = computed(() => merchants.filter((m) => favs.isFav(m.id)))

const oldPassword = ref('')
const newPassword = ref('')
const newPassword2 = ref('')
const pwdMsg = ref('')

const submitPwd = () => {
  pwdMsg.value = ''
  if (newPassword.value !== newPassword2.value) {
    pwdMsg.value = '两次新密码不一致'
    return
  }
  const res = auth.changePassword({ oldPassword: oldPassword.value, newPassword: newPassword.value })
  pwdMsg.value = res.ok ? '密码修改成功' : res.message || '修改失败'
  if (res.ok) {
    oldPassword.value = ''
    newPassword.value = ''
    newPassword2.value = ''
  }
}

const logout = () => {
  auth.logout()
  router.replace('/')
}
</script>

<template>
  <div class="page">
    <div class="title">个人中心</div>

    <div class="card">
      <div class="row">
        <div class="label">当前用户</div>
        <div class="value">👤 {{ auth.displayName }}</div>
      </div>
      <div class="row">
        <div class="label">手机号</div>
        <div class="value">{{ auth.user?.phone }}</div>
      </div>
      <div class="actions">
        <button class="btn danger" type="button" @click="logout">退出登录</button>
      </div>
    </div>

    <div class="card">
      <div class="section-title">收藏的商家（{{ favs.count }}）</div>

      <div v-if="favList.length === 0" class="empty">
        <div class="empty-title">还没有收藏商家</div>
        <button class="btn" type="button" @click="router.push('/merchants')">去逛逛</button>
      </div>

      <div v-else class="fav-list">
        <button v-for="m in favList" :key="m.id" class="fav-item" type="button" @click="router.push(`/merchants/${m.id}`)">
          <img v-if="m.images?.[0]" class="thumb" :src="m.images[0]" :alt="m.name" />
          <div class="info">
            <div class="name">{{ m.name }}</div>
            <div class="meta">{{ m.tag }}</div>
          </div>
          <button class="mini ghost" type="button" @click.stop="favs.toggle(m.id)">取消收藏</button>
        </button>
      </div>
    </div>

    <div class="card">
      <div class="section-title">修改密码</div>
      <div class="hint">演示功能：密码仅保存在本地。</div>

      <label class="field">
        <div class="label">原密码</div>
        <input v-model="oldPassword" class="control" type="password" placeholder="若之前未设置可留空" />
      </label>

      <label class="field">
        <div class="label">新密码</div>
        <input v-model="newPassword" class="control" type="password" placeholder="至少 6 位" />
      </label>

      <label class="field">
        <div class="label">确认新密码</div>
        <input v-model="newPassword2" class="control" type="password" placeholder="再输入一次新密码" />
      </label>

      <div v-if="pwdMsg" class="msg">{{ pwdMsg }}</div>

      <div class="actions">
        <button class="btn" type="button" @click="submitPwd">确认修改</button>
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
  font-weight: 1000;
  color: #111827;
}

.card {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 14px;
  padding: 14px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.section-title {
  font-weight: 1000;
  color: #111827;
}

.row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.label {
  color: #6b7280;
  font-weight: 900;
  font-size: 13px;
}

.value {
  color: #111827;
  font-weight: 900;
  font-size: 13px;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 4px;
}

.btn {
  border: 0;
  border-radius: 12px;
  padding: 10px 12px;
  background: #111827;
  color: #fff;
  cursor: pointer;
  font-weight: 900;
}

.btn.danger {
  background: #dc2626;
}

.empty {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
}

.empty-title {
  font-weight: 900;
  color: #111827;
}

.fav-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fav-item {
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 14px;
  padding: 10px;
  background: #fff;
  cursor: pointer;
  display: grid;
  grid-template-columns: 56px 1fr auto;
  gap: 10px;
  align-items: center;
  text-align: left;
}

.thumb {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  object-fit: cover;
}

.info {
  min-width: 0;
}

.name {
  font-weight: 1000;
  color: #111827;
}

.meta {
  margin-top: 2px;
  font-size: 12px;
  color: #6b7280;
  font-weight: 800;
}

.mini {
  border: 0;
  border-radius: 12px;
  padding: 8px 10px;
  cursor: pointer;
  font-weight: 900;
}

.mini.ghost {
  background: transparent;
  color: #111827;
  border: 1px solid rgba(0, 0, 0, 0.14);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.control {
  border: 1px solid rgba(0, 0, 0, 0.14);
  border-radius: 12px;
  padding: 10px 10px;
  outline: none;
}

.hint {
  color: #6b7280;
  font-size: 12px;
  font-weight: 700;
}

.msg {
  color: #111827;
  font-size: 13px;
  font-weight: 900;
}
</style>

