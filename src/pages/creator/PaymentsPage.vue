<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useCreatorStore } from '@/entities/creator/model';
import { getTgId } from '@/shared/lib/telegram';
import { Card, LoadingSpinner, EmptyState } from '@/shared/ui';
import { PeriodFilter } from '@/features/period-filter';
import { formatMoney, getDateFrom } from '@/shared/lib/format';

const store = useCreatorStore();

function loadData(days: number) {
  store.fetchDashboard(getTgId(), getDateFrom(days));
}

onMounted(() => {
  if (!store.dashboard) loadData(7);
});

const payments = computed(() => store.dashboard?.payments ?? []);

function statusLabel(status: string): string {
  switch (status) {
    case 'paid': return 'Выплачено';
    case 'accrued': return 'Начислено';
    case 'pending': return 'В ожидании';
    default: return status;
  }
}

function statusClass(status: string): string {
  switch (status) {
    case 'paid': return 'payment--paid';
    case 'accrued': return 'payment--accrued';
    case 'pending': return 'payment--pending';
    default: return '';
  }
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}
</script>

<template>
  <div>
    <PeriodFilter @change="loadData" />

    <LoadingSpinner v-if="store.loading" />
    <EmptyState v-else-if="store.error" :message="store.error" />

    <template v-else>
      <EmptyState v-if="payments.length === 0" message="Нет выплат за выбранный период" />

      <Card v-for="payment in payments" :key="payment.id">
        <div class="payment" :class="statusClass(payment.status)">
          <div class="payment__row">
            <span class="payment__amount">{{ formatMoney(payment.amount) }} ₽</span>
            <span class="payment__status">{{ statusLabel(payment.status) }}</span>
          </div>
          <div class="payment__date">{{ formatDate(payment.date) }}</div>
        </div>
      </Card>
    </template>
  </div>
</template>

<style scoped>
.payment__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.payment__amount {
  font-size: 16px;
  font-weight: 600;
  color: var(--tg-theme-text-color, #000);
}

.payment__status {
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 10px;
  font-weight: 500;
}

.payment--paid .payment__status {
  background: #e8f5e9;
  color: #2e7d32;
}

.payment--accrued .payment__status {
  background: #e3f2fd;
  color: #1565c0;
}

.payment--pending .payment__status {
  background: #fff8e1;
  color: #f57f17;
}

.payment__date {
  margin-top: 6px;
  font-size: 13px;
  color: var(--tg-theme-hint-color, #999);
}
</style>
