import { ref } from 'vue';
import { defineStore } from 'pinia';
import { apiClient } from '@/shared/api/client';
import { DashboardSchema, type Dashboard } from '@/shared/api/types';

export const useCreatorStore = defineStore('creator', () => {
  const dashboard = ref<Dashboard | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchDashboard(tgId: string, dateFrom: string) {
    loading.value = true;
    error.value = null;
    try {
      const { data } = await apiClient.get(`/creators/${tgId}/dashboard`, {
        params: { dateFrom },
      });
      dashboard.value = DashboardSchema.parse(data);
    } catch (e: any) {
      error.value = e?.response?.data?.message || 'Ошибка загрузки данных';
      dashboard.value = null;
    } finally {
      loading.value = false;
    }
  }

  function reset() {
    dashboard.value = null;
    loading.value = false;
    error.value = null;
  }

  return { dashboard, loading, error, fetchDashboard, reset };
});
