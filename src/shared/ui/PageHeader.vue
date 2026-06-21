<script setup lang="ts">
import { useRouter } from 'vue-router';

const props = defineProps<{
  title: string;
  showBack?: boolean;
}>();

const router = useRouter();

function goBack() {
  router.back();
}
</script>

<template>
  <div class="page-header">
    <button v-if="showBack" class="page-header__back" @click="goBack">
      ← Назад
    </button>
    <h1 class="page-header__title">{{ title }}</h1>
  </div>
</template>

<style scoped>
.page-header {
  padding: 16px 0 12px;
}

.page-header__back {
  background: none;
  border: none;
  color: var(--tg-theme-link-color, #2481cc);
  font-size: 14px;
  cursor: pointer;
  padding: 0;
  margin-bottom: 8px;
}

.page-header__title {
  font-size: 22px;
  font-weight: 700;
  color: var(--tg-theme-text-color, #000);
  margin: 0;
}
</style>
