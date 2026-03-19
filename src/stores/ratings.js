import { defineStore } from 'pinia'

const STORAGE_KEY = 'eggsu_ratings_v1'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { myRatings: {} }
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return { myRatings: {} }
    return {
      myRatings: parsed.myRatings && typeof parsed.myRatings === 'object' ? parsed.myRatings : {},
    }
  } catch {
    return { myRatings: {} }
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ myRatings: state.myRatings }))
  } catch {
    // ignore
  }
}

export const useRatingsStore = defineStore('ratings', {
  state: () => loadState(),
  actions: {
    rate(merchantId, value) {
      const id = String(merchantId)
      const v = Number(value)
      if (!Number.isFinite(v) || v < 1 || v > 5) return
      this.myRatings[id] = Math.round(v)
      saveState(this)
    },
    clearRating(merchantId) {
      const id = String(merchantId)
      delete this.myRatings[id]
      saveState(this)
    },
  },
})

export function calcDisplayedRating({ baseRating, baseRatingCount, myRating }) {
  const br = Number(baseRating)
  const bc = Number(baseRatingCount)
  const mr = Number(myRating)
  if (!Number.isFinite(br) || !Number.isFinite(bc) || bc <= 0) {
    return Number.isFinite(mr) ? mr : 0
  }
  if (!Number.isFinite(mr) || mr <= 0) return br
  const avg = (br * bc + mr) / (bc + 1)
  return Math.round(avg * 10) / 10
}

