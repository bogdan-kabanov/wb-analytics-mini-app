<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { initTelegram, getTgId, setDevTgId } from '@/shared/lib/telegram';
import { apiClient } from '@/shared/api/client';
import { LoadingSpinner } from '@/shared/ui';

const router = useRouter();
const detecting = ref(true);
const devTgId = ref('472610234');

onMounted(async () => {
  initTelegram();

  const tgId = getTgId();

  if (tgId === '0') {
    detecting.value = false;
    return;
  }

  try {
    await apiClient.get(`/creators/${tgId}`);
    router.replace('/creator/dashboard');
  } catch {
    try {
      await apiClient.get('/admin/creators');
      router.replace('/admin/overview');
    } catch {
      router.replace('/creator/dashboard');
    }
  } finally {
    detecting.value = false;
  }
});

function goCreator() {
  setDevTgId(devTgId.value);
  router.push('/creator/dashboard');
}

function goAdmin() {
  setDevTgId(devTgId.value);
  router.push('/admin/overview');
}
</script>

<template>
  <div class="app">
    <LoadingSpinner v-if="detecting" />

    <template v-else>
      <div v-if="getTgId() === '0' && $route.path === '/'" class="role-select">
        <h2 class="role-select__title">Режим разработки</h2>
        <p class="role-select__hint">Введите Telegram ID для тестирования:</p>
        <input v-model="devTgId" class="role-select__input" placeholder="Telegram ID" />
        <button class="role-select__btn" @click="goCreator">Войти как Креатор</button>
        <button class="role-select__btn" @click="goAdmin">Войти как Администратор</button>
      </div>

      <router-view v-else />
    </template>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
}

.role-select {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 40px 16px;
  min-height: 100vh;
}

.role-select__title {
  font-size: 18px;
  font-weight: 700;
  color: var(--tg-theme-text-color, #000);
  margin: 0;
}

.role-select__hint {
  font-size: 14px;
  color: var(--tg-theme-hint-color, #999);
  margin: 0;
}

.role-select__btn {
  width: 200px;
  padding: 12px;
  border: none;
  border-radius: 10px;
  background: var(--tg-theme-button-color, #2481cc);
  color: var(--tg-theme-button-text-color, #fff);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.role-select__input {
  width: 200px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 14px;
  text-align: center;
}
</style>
