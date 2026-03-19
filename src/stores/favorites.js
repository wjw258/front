import { defineStore } from 'pinia'

const STORAGE_KEY = 'eggsu_favorites_v1'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ids: {} }
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return { ids: {} }
    return { ids: parsed.ids && typeof parsed.ids === 'object' ? parsed.ids : {} }
  } catch {
    return { ids: {} }
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ids: state.ids }))
  } catch {
    // ignore
  }
}

export const useFavoritesStore = defineStore('favorites', {
  state: () => loadState(),
  getters: {
    isFav: (state) => (merchantId) => !!state.ids[String(merchantId)],
    count: (state) => Object.keys(state.ids).length,
  },
  actions: {
    toggle(merchantId) {
      const id = String(merchantId)
      if (this.ids[id]) delete this.ids[id]
      else this.ids[id] = true
      saveState(this)
    },
    clear() {
      this.ids = {}
      saveState(this)
    },
  },
})

