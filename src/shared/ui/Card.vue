<script setup lang="ts">
defineProps<{
  title?: string;
}>();
</script>

<template>
  <div class="card">
    <div v-if="title" class="card__title">{{ title }}</div>
    <slot />
  </div>
</template>

<style scoped>
.card {
  background: var(--tg-theme-bg-color, #fff);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.card__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--tg-theme-text-color, #000);
  margin-bottom: 12px;
}
</style>
