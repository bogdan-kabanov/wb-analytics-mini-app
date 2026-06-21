<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits<{
  change: [days: number];
}>();

const selected = ref(7);

const options = [
  { label: 'Сегодня', days: 1 },
  { label: 'Неделя', days: 7 },
  { label: 'Месяц', days: 30 },
];

function select(days: number) {
  selected.value = days;
  emit('change', days);
}
</script>

<template>
  <div class="period-filter">
    <button
      v-for="opt in options"
      :key="opt.days"
      class="period-filter__btn"
      :class="{ 'period-filter__btn--active': selected === opt.days }"
      @click="select(opt.days)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<style scoped>
.period-filter {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.period-filter__btn {
  flex: 1;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  background: var(--tg-theme-secondary-bg-color, #f0f0f0);
  color: var(--tg-theme-text-color, #000);
  transition: background 0.2s, color 0.2s;
}

.period-filter__btn--active {
  background: var(--tg-theme-button-color, #2481cc);
  color: var(--tg-theme-button-text-color, #fff);
}
</style>
