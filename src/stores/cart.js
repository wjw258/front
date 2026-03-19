import { defineStore } from 'pinia'
import { getMerchantById } from '@/data/merchants'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: loadCartItems(),
  }),
  getters: {
    count: (state) => Object.values(state.items).reduce((sum, it) => sum + it.qty, 0),
    total: (state) => Object.values(state.items).reduce((sum, it) => sum + it.unitPrice * it.qty, 0),
    list: (state) => Object.values(state.items),
  },
  actions: {
    addItem(merchantId, qty = 1) {
      const m = getMerchantById(merchantId)
      if (!m) return
      const n = Math.floor(Number(qty))
      if (!Number.isFinite(n) || n <= 0) return
      const key = String(m.id)

      const existing = this.items[key]
      const nextQty = (existing?.qty || 0) + n
      this.items[key] = {
        merchantId: m.id,
        name: m.name,
        tag: m.tag,
        unitLabel: m.unitLabel,
        unitPrice: Number(m.unitPrice) || 0,
        image: m.images?.[0] || '',
        qty: nextQty,
      }
      saveCartItems(this.items)
    },
    setQty(merchantId, qty) {
      const key = String(merchantId)
      const n = Math.floor(Number(qty))
      if (!Number.isFinite(n)) return
      if (n <= 0) {
        delete this.items[key]
      } else {
        const it = this.items[key]
        if (!it) return
        it.qty = n
      }
      saveCartItems(this.items)
    },
    removeItem(merchantId) {
      const key = String(merchantId)
      delete this.items[key]
      saveCartItems(this.items)
    },
    clear() {
      this.items = {}
      saveCartItems(this.items)
    },
  },
})

const STORAGE_KEY = 'eggsu_cart_v2'

function loadCartItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return {}
    return parsed
  } catch {
    return {}
  }
}

function saveCartItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // ignore
  }
}

