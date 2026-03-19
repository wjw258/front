<script setup>
import { computed, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const mode = ref('login') // login | register
const phone = ref('')
const name = ref('')
const code = ref('')
const password = ref('')
const password2 = ref('')
const error = ref('')

const title = computed(() => (mode.value === 'register' ? '买家注册' : '买家登录'))

const submit = () => {
  error.value = ''
  const p = phone.value.trim()
  if (!/^1\d{10}$/.test(p)) {
    error.value = '请输入 11 位手机号（以 1 开头）'
    return
  }
  if (!code.value.trim()) {
    error.value = '请输入验证码（演示：任意内容即可）'
    return
  }
  if (mode.value === 'register') {
    if (password.value.trim().length < 6) {
      error.value = '密码至少 6 位（演示）'
      return
    }
    if (password.value !== password2.value) {
      error.value = '两次密码不一致'
      return
    }
  }
  const ok =
    mode.value === 'register'
      ? auth.register({ phone: p, name: name.value, password: password.value })
      : auth.login({ phone: p, name: name.value })
  if (!ok) {
    error.value = mode.value === 'register' ? '注册失败，请重试' : '登录失败，请重试'
    return
  }
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
  router.replace(redirect)
}
</script>

<template>
  <div class="page">
    <div class="title">{{ title }}</div>

    <div class="card">
      <div class="switch">
        <button class="seg" :class="{ on: mode === 'login' }" type="button" @click="mode = 'login'">登录</button>
        <button class="seg" :class="{ on: mode === 'register' }" type="button" @click="mode = 'register'">
          注册
        </button>
      </div>

      <label class="field">
        <div class="label">手机号</div>
        <input v-model="phone" class="control" inputmode="numeric" placeholder="请输入手机号" />
      </label>

      <label class="field">
        <div class="label">昵称（可选）</div>
        <input v-model="name" class="control" placeholder="比如：小王" />
      </label>

      <label v-if="mode === 'register'" class="field">
        <div class="label">密码（演示）</div>
        <input v-model="password" class="control" type="password" placeholder="至少 6 位" />
      </label>

      <label v-if="mode === 'register'" class="field">
        <div class="label">确认密码</div>
        <input v-model="password2" class="control" type="password" placeholder="再输入一次密码" />
      </label>

      <label class="field">
        <div class="label">验证码</div>
        <input v-model="code" class="control" placeholder="演示：随便填" />
      </label>

      <div v-if="error" class="error">{{ error }}</div>

      <div class="actions">
        <button class="btn ghost" type="button" @click="$router.back()">取消</button>
        <button class="btn" type="button" @click="submit">{{ mode === 'register' ? '注册并登录' : '登录' }}</button>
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
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  padding: 6px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 14px;
  background: #f8fafc;
}

.seg {
  border: 0;
  border-radius: 12px;
  padding: 10px 12px;
  cursor: pointer;
  font-weight: 900;
  color: #6b7280;
  background: transparent;
}

.seg.on {
  background: #111827;
  color: #fff;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.label {
  font-size: 12px;
  color: #6b7280;
  font-weight: 800;
}

.control {
  border: 1px solid rgba(0, 0, 0, 0.14);
  border-radius: 12px;
  padding: 10px 10px;
  outline: none;
}

.error {
  color: #dc2626;
  font-weight: 900;
  font-size: 13px;
}

.actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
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

