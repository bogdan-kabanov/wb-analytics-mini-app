<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();

const navItems = [
  { to: '/admin/overview', label: '👥 Креаторы' },
  { to: '/admin/stocks', label: '📦 Остатки' },
  { to: '/admin/add-creator', label: '➕ Добавить' },
];
</script>

<template>
  <div class="admin-layout">
    <div class="admin-layout__header">
      <h1 class="admin-layout__title">Админ-панель</h1>
    </div>

    <nav class="admin-layout__nav">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="admin-layout__nav-item"
        :class="{ 'admin-layout__nav-item--active': route.path === item.to }"
      >
        {{ item.label }}
      </router-link>
    </nav>

    <main class="admin-layout__content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  padding: 0 16px;
  min-height: 100vh;
}

.admin-layout__header {
  padding: 16px 0 8px;
}

.admin-layout__title {
  font-size: 20px;
  font-weight: 700;
  color: var(--tg-theme-text-color, #000);
  margin: 0;
}

.admin-layout__nav {
  display: flex;
  gap: 8px;
  padding: 12px 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.admin-layout__nav::-webkit-scrollbar {
  display: none;
}

.admin-layout__nav-item {
  white-space: nowrap;
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 13px;
  text-decoration: none;
  background: var(--tg-theme-secondary-bg-color, #f0f0f0);
  color: var(--tg-theme-text-color, #000);
  transition: background 0.2s;
}

.admin-layout__nav-item--active {
  background: var(--tg-theme-button-color, #2481cc);
  color: var(--tg-theme-button-text-color, #fff);
}

.admin-layout__content {
  padding-bottom: 24px;
}
</style>
