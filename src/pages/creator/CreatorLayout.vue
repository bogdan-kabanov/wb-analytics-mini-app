<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useCreatorStore } from '@/entities/creator/model';

const creatorStore = useCreatorStore();
const route = useRoute();

const greeting = computed(() => creatorStore.dashboard?.creator.greeting || 'Добро пожаловать!');
const name = computed(() => creatorStore.dashboard?.creator.name || '');

const navItems = [
  { to: '/creator/dashboard', label: '📊 Сводка' },
  { to: '/creator/sales', label: '🛒 Продажи' },
  { to: '/creator/turnover', label: '💰 Оборот' },
  { to: '/creator/commission', label: '📈 Комиссия' },
  { to: '/creator/payments', label: '💳 Выплаты' },
];
</script>

<template>
  <div class="creator-layout">
    <div class="creator-layout__header">
      <p class="creator-layout__greeting">{{ greeting }}</p>
      <p v-if="name" class="creator-layout__name">{{ name }}</p>
    </div>

    <nav class="creator-layout__nav">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="creator-layout__nav-item"
        :class="{ 'creator-layout__nav-item--active': route.path === item.to }"
      >
        {{ item.label }}
      </router-link>
    </nav>

    <main class="creator-layout__content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.creator-layout {
  padding: 0 16px;
  min-height: 100vh;
}

.creator-layout__header {
  padding: 16px 0 8px;
}

.creator-layout__greeting {
  font-size: 14px;
  color: var(--tg-theme-hint-color, #999);
  margin: 0 0 4px;
}

.creator-layout__name {
  font-size: 18px;
  font-weight: 700;
  color: var(--tg-theme-text-color, #000);
  margin: 0;
}

.creator-layout__nav {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding: 12px 0;
  scrollbar-width: none;
}

.creator-layout__nav::-webkit-scrollbar {
  display: none;
}

.creator-layout__nav-item {
  white-space: nowrap;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 13px;
  text-decoration: none;
  background: var(--tg-theme-secondary-bg-color, #f0f0f0);
  color: var(--tg-theme-text-color, #000);
  transition: background 0.2s;
}

.creator-layout__nav-item--active {
  background: var(--tg-theme-button-color, #2481cc);
  color: var(--tg-theme-button-text-color, #fff);
}

.creator-layout__content {
  padding-bottom: 24px;
}
</style>
