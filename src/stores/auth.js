import { defineStore } from 'pinia'

const STORAGE_KEY = 'eggsu_auth_v1'

function loadAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { user: null }
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return { user: null }
    return { user: parsed.user || null }
  } catch {
    return { user: null }
  }
}

function saveAuth(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: state.user }))
  } catch {
    // ignore
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => loadAuth(),
  getters: {
    isAuthed: (state) => !!state.user,
    displayName: (state) => state.user?.name || '未登录',
  },
  actions: {
    login({ phone, name }) {
      const p = String(phone || '').trim()
      const n = String(name || '').trim()
      if (!p) return false
      this.user = {
        phone: p,
        name: n || `买家${p.slice(-4)}`,
        password: this.user?.password || '',
      }
      saveAuth(this)
      return true
    },
    register({ phone, name, password }) {
      const p = String(phone || '').trim()
      const n = String(name || '').trim()
      const pw = String(password || '')
      if (!p) return false
      if (pw.trim().length < 6) return false
      this.user = { phone: p, name: n || `买家${p.slice(-4)}`, password: pw }
      saveAuth(this)
      return true
    },
    changePassword({ oldPassword, newPassword }) {
      if (!this.user) return { ok: false, message: '未登录' }
      const oldPw = String(oldPassword || '')
      const newPw = String(newPassword || '')
      const current = String(this.user.password || '')
      if (current && oldPw !== current) return { ok: false, message: '原密码不正确' }
      if (newPw.trim().length < 6) return { ok: false, message: '新密码至少 6 位' }
      this.user = { ...this.user, password: newPw }
      saveAuth(this)
      return { ok: true }
    },
    logout() {
      this.user = null
      saveAuth(this)
    },
  },
})

