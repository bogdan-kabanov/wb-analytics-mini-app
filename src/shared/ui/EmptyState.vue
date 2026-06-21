<script setup lang="ts">
defineProps<{
  message?: string;
}>();
</script>

<template>
  <div class="empty-state">
    <span class="empty-state__icon">📭</span>
    <p class="empty-state__text">{{ message || 'Нет данных' }}</p>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 16px;
}

.empty-state__icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.empty-state__text {
  color: var(--tg-theme-hint-color, #999);
  font-size: 15px;
  text-align: center;
  margin: 0;
}
</style>
