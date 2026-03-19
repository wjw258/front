<script setup>
import { computed, ref } from 'vue'

const form = ref({
  gender: 'male',
  age: 28,
  weightKg: 65,
  activity: 'normal',
  pregnant: false,
})

const eggsPerDay = computed(() => {
  const w = Number(form.value.weightKg) || 0
  const activityFactor = form.value.activity === 'low' ? 0.9 : form.value.activity === 'high' ? 1.3 : 1.1
  const baseProtein = w * activityFactor
  const pregnancyBonus = form.value.pregnant ? 12 : 0
  const proteinNeed = baseProtein + pregnancyBonus
  const eggs = Math.max(1, Math.min(6, Math.round(proteinNeed / 18)))
  return eggs
})
</script>

<template>
  <div class="page">
    <div class="title">营养计算器</div>

    <div class="card">
      <div class="grid">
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
        <div class="hint">简化估算，仅供参考；如有慢病/特殊人群建议咨询医生或营养师。</div>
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
}

.grid {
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
  padding: 12px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid rgba(0, 0, 0, 0.06);
  font-weight: 900;
  color: #0f172a;
}

.eggs {
  font-size: 22px;
  padding: 0 4px;
}

.hint {
  margin-top: 6px;
  font-size: 12px;
  color: #6b7280;
  font-weight: 600;
}
</style>

