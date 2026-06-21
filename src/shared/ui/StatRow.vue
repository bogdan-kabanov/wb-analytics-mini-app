<script setup lang="ts">
defineProps<{
  label: string;
  value: string | number;
  suffix?: string;
}>();
</script>

<template>
  <div class="stat-row">
    <span class="stat-row__label">{{ label }}</span>
    <span class="stat-row__value">
      {{ value }}<span v-if="suffix" class="stat-row__suffix">{{ suffix }}</span>
    </span>
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--tg-theme-secondary-bg-color, #f0f0f0);
}

.stat-row:last-child {
  border-bottom: none;
}

.stat-row__label {
  color: var(--tg-theme-hint-color, #999);
  font-size: 14px;
}

.stat-row__value {
  font-weight: 600;
  font-size: 15px;
  color: var(--tg-theme-text-color, #000);
}

.stat-row__suffix {
  font-size: 12px;
  color: var(--tg-theme-hint-color, #999);
  margin-left: 4px;
}
</style>
