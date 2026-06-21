<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useCreatorStore } from '@/entities/creator/model';
import { getTgId } from '@/shared/lib/telegram';
import { Card, StatRow, LoadingSpinner, EmptyState } from '@/shared/ui';
import { PeriodFilter } from '@/features/period-filter';
import { formatMoney, getDateFrom } from '@/shared/lib/format';

const store = useCreatorStore();

function loadData(days: number) {
  store.fetchDashboard(getTgId(), getDateFrom(days));
}

onMounted(() => {
  if (!store.dashboard) loadData(7);
});

const commission = computed(() => store.dashboard?.commission);
const daysInTeam = computed(() => store.dashboard?.creator.daysInTeam ?? 0);
</script>

<template>
  <div>
    <PeriodFilter @change="loadData" />

    <LoadingSpinner v-if="store.loading" />
    <EmptyState v-else-if="store.error" :message="store.error" />

    <template v-else-if="commission">
      <Card title="Комиссия за период">
        <StatRow label="Ставка комиссии" :value="commission.percent + '%'" />
        <StatRow label="База начисления" :value="formatMoney(commission.base)" suffix="₽" />
        <StatRow label="Сумма комиссии" :value="formatMoney(commission.amount)" suffix="₽" />
      </Card>

      <Card title="Информация">
        <StatRow label="Дней в команде" :value="daysInTeam" />
      </Card>
    </template>
  </div>
</template>
