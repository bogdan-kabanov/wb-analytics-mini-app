import { ref } from 'vue';
import { defineStore } from 'pinia';
import { apiClient } from '@/shared/api/client';
import {
  CreatorOverviewSchema,
  StockRowSchema,
  type CreatorOverview,
  type StockRow,
} from '@/shared/api/types';
import { z } from 'zod';

export const useAdminStore = defineStore('admin', () => {
  const creators = ref<CreatorOverview[]>([]);
  const stocks = ref<StockRow[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchCreators() {
    loading.value = true;
    error.value = null;
    try {
      const { data } = await apiClient.get('/admin/creators');
      creators.value = z.array(CreatorOverviewSchema).parse(data);
    } catch (e: any) {
      error.value = e?.response?.data?.message || 'Ошибка загрузки креаторов';
    } finally {
      loading.value = false;
    }
  }

  async function fetchStocks(dateFrom: string) {
    loading.value = true;
    error.value = null;
    try {
      const { data } = await apiClient.get('/admin/stocks', {
        params: { dateFrom },
      });
      stocks.value = z.array(StockRowSchema).parse(data);
    } catch (e: any) {
      error.value = e?.response?.data?.message || 'Ошибка загрузки остатков';
    } finally {
      loading.value = false;
    }
  }

  async function addCreator(tgId: string, name: string, commissionPercent: number) {
    const { data } = await apiClient.post('/admin/creators', {
      tgId,
      name,
      commissionPercent,
    });
    return data as { creator: CreatorOverview; inviteLink: string };
  }

  async function deleteCreator(tgId: string) {
    await apiClient.delete(`/admin/creators/${tgId}`);
    creators.value = creators.value.filter((c) => c.tgId !== tgId);
  }

  async function registerPayment(tgId: string, amount: number) {
    await apiClient.post(`/admin/creators/${tgId}/payments`, { amount });
  }

  return {
    creators,
    stocks,
    loading,
    error,
    fetchCreators,
    fetchStocks,
    addCreator,
    deleteCreator,
    registerPayment,
  };
});
