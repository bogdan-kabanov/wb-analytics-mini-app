<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useCreatorStore } from '@/entities/creator/model';
import { getTgId } from '@/shared/lib/telegram';
import { Card, StatRow, LoadingSpinner, EmptyState } from '@/shared/ui';
import { PeriodFilter } from '@/features/period-filter';
import { formatMoney, formatNumber, getDateFrom } from '@/shared/lib/format';

const store = useCreatorStore();

function loadData(days: number) {
  store.fetchDashboard(getTgId(), getDateFrom(days));
}

onMounted(() => loadData(7));

const sales = computed(() => store.dashboard?.sales);
const turnover = computed(() => store.dashboard?.turnover);
const commission = computed(() => store.dashboard?.commission);

const avgCheck = computed(() => {
  if (!sales.value || sales.value.totalCount === 0) return 0;
  return Math.round(sales.value.totalAmount / sales.value.totalCount);
});

const buyoutRate = computed(() => {
  if (!sales.value || !turnover.value || turnover.value.totalCount === 0) return 0;
  return Math.round((sales.value.totalCount / turnover.value.totalCount) * 100);
});
</script>

<template>
  <div>
    <PeriodFilter @change="loadData" />

    <LoadingSpinner v-if="store.loading" />
    <EmptyState v-else-if="store.error" :message="store.error" />

    <template v-else-if="store.dashboard">
      <Card title="Заказы и выкупы">
        <StatRow label="Заказов" :value="formatNumber(turnover?.totalCount ?? 0)" suffix="шт" />
        <StatRow label="Выкупов" :value="formatNumber(sales?.totalCount ?? 0)" suffix="шт" />
        <StatRow label="% выкупа" :value="buyoutRate + '%'" />
      </Card>

      <Card title="Финансы">
        <StatRow label="Выручка (выкупы)" :value="formatMoney(sales?.totalAmount ?? 0)" suffix="₽" />
        <StatRow label="Оборот (заказы)" :value="formatMoney(turnover?.totalAmount ?? 0)" suffix="₽" />
        <StatRow label="Средний чек" :value="formatMoney(avgCheck)" suffix="₽" />
      </Card>

      <Card title="Комиссия">
        <StatRow label="Ставка" :value="commission?.percent + '%'" />
        <StatRow label="База" :value="formatMoney(commission?.base ?? 0)" suffix="₽" />
        <StatRow label="К выплате" :value="formatMoney(commission?.amount ?? 0)" suffix="₽" />
      </Card>
    </template>
  </div>
</template>
