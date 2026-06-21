<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAdminStore } from '@/entities/admin/model';
import { apiClient } from '@/shared/api/client';
import { DashboardSchema, type Dashboard } from '@/shared/api/types';
import { Card, StatRow, LoadingSpinner, EmptyState } from '@/shared/ui';
import { PeriodFilter } from '@/features/period-filter';
import { formatMoney, formatNumber, getDateFrom } from '@/shared/lib/format';

const route = useRoute();
const router = useRouter();
const adminStore = useAdminStore();

const tgId = computed(() => route.params.tgId as string);
const dashboard = ref<Dashboard | null>(null);
const loading = ref(false);
const error = ref('');

const paymentAmount = ref<number>(0);
const paymentSubmitting = ref(false);
const paymentSuccess = ref(false);
const paymentError = ref('');

async function loadDashboard(days: number) {
  loading.value = true;
  error.value = '';
  try {
    const { data } = await apiClient.get(`/creators/${tgId.value}/dashboard`, {
      params: { dateFrom: getDateFrom(days) },
    });
    dashboard.value = DashboardSchema.parse(data);
  } catch (e: any) {
    error.value = e?.response?.data?.message || 'Ошибка загрузки';
  } finally {
    loading.value = false;
  }
}

onMounted(() => loadDashboard(7));

async function handleDelete() {
  if (!confirm('Удалить креатора?')) return;
  try {
    await adminStore.deleteCreator(tgId.value);
    router.push('/admin/overview');
  } catch (e: any) {
    error.value = e?.response?.data?.message || 'Ошибка удаления';
  }
}

async function handlePayment() {
  if (paymentAmount.value <= 0) {
    paymentError.value = 'Введите сумму';
    return;
  }
  paymentSubmitting.value = true;
  paymentError.value = '';
  paymentSuccess.value = false;
  try {
    await adminStore.registerPayment(tgId.value, paymentAmount.value);
    paymentSuccess.value = true;
    paymentAmount.value = 0;
    loadDashboard(7);
  } catch (e: any) {
    paymentError.value = e?.response?.data?.message || 'Ошибка регистрации выплаты';
  } finally {
    paymentSubmitting.value = false;
  }
}
</script>

<template>
  <div>
    <button class="back-btn" @click="router.push('/admin/overview')">← Назад</button>

    <PeriodFilter @change="loadDashboard" />

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="error" :message="error" />

    <template v-else-if="dashboard">
      <Card :title="dashboard.creator.name">
        <StatRow label="Telegram ID" :value="dashboard.creator.tgId" />
        <StatRow label="Дней в команде" :value="dashboard.creator.daysInTeam" />
      </Card>

      <Card title="Продажи">
        <StatRow label="Выручка" :value="formatMoney(dashboard.sales.totalAmount)" suffix="₽" />
        <StatRow label="Количество" :value="formatNumber(dashboard.sales.totalCount)" suffix="шт" />
      </Card>

      <Card title="Оборот">
        <StatRow label="Сумма" :value="formatMoney(dashboard.turnover.totalAmount)" suffix="₽" />
        <StatRow label="Количество" :value="formatNumber(dashboard.turnover.totalCount)" suffix="шт" />
      </Card>

      <Card title="Комиссия">
        <StatRow label="Ставка" :value="dashboard.commission.percent + '%'" />
        <StatRow label="База" :value="formatMoney(dashboard.commission.base)" suffix="₽" />
        <StatRow label="К выплате" :value="formatMoney(dashboard.commission.amount)" suffix="₽" />
      </Card>

      <Card title="Регистрация выплаты">
        <form class="pay-form" @submit.prevent="handlePayment">
          <input
            v-model.number="paymentAmount"
            class="pay-form__input"
            type="number"
            min="1"
            placeholder="Сумма"
            inputmode="numeric"
          />
          <button class="pay-form__btn" type="submit" :disabled="paymentSubmitting">
            {{ paymentSubmitting ? '...' : 'Выплатить' }}
          </button>
        </form>
        <p v-if="paymentError" class="pay-form__error">{{ paymentError }}</p>
        <p v-if="paymentSuccess" class="pay-form__success">Выплата зарегистрирована</p>
      </Card>

      <Card title="История выплат">
        <EmptyState v-if="dashboard.payments.length === 0" message="Нет выплат" />
        <div v-for="p in dashboard.payments" :key="p.id" class="payment-item">
          <span>{{ formatMoney(p.amount) }} ₽</span>
          <span class="payment-item__date">{{ new Date(p.date).toLocaleDateString('ru-RU') }}</span>
          <span class="payment-item__status">{{ p.status }}</span>
        </div>
      </Card>

      <button class="delete-btn" @click="handleDelete">🗑 Удалить креатора</button>
    </template>
  </div>
</template>

<style scoped>
.back-btn {
  background: none;
  border: none;
  color: var(--tg-theme-link-color, #2481cc);
  font-size: 14px;
  cursor: pointer;
  padding: 0;
  margin-bottom: 12px;
}

.pay-form {
  display: flex;
  gap: 8px;
}

.pay-form__input {
  flex: 1;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--tg-theme-secondary-bg-color, #e0e0e0);
  font-size: 14px;
  background: var(--tg-theme-secondary-bg-color, #f8f8f8);
  color: var(--tg-theme-text-color, #000);
  outline: none;
}

.pay-form__btn {
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: var(--tg-theme-button-color, #2481cc);
  color: var(--tg-theme-button-text-color, #fff);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.pay-form__btn:disabled {
  opacity: 0.6;
}

.pay-form__error {
  color: #c62828;
  font-size: 13px;
  margin: 8px 0 0;
}

.pay-form__success {
  color: #2e7d32;
  font-size: 13px;
  margin: 8px 0 0;
}

.payment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid var(--tg-theme-secondary-bg-color, #f0f0f0);
  font-size: 13px;
}

.payment-item:last-child {
  border-bottom: none;
}

.payment-item__date {
  color: var(--tg-theme-hint-color, #999);
}

.payment-item__status {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 8px;
  background: var(--tg-theme-secondary-bg-color, #f0f0f0);
}

.delete-btn {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: #ffebee;
  color: #c62828;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 12px;
}
</style>
