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

onMounted(() => {
  if (!store.dashboard) loadData(7);
});

const turnover = computed(() => store.dashboard?.turnover);
</script>

<template>
  <div>
    <PeriodFilter @change="loadData" />

    <LoadingSpinner v-if="store.loading" />
    <EmptyState v-else-if="store.error" :message="store.error" />

    <template v-else-if="turnover">
      <Card title="Итого оборот">
        <StatRow label="Сумма" :value="formatMoney(turnover.totalAmount)" suffix="₽" />
        <StatRow label="Количество" :value="formatNumber(turnover.totalCount)" suffix="шт" />
      </Card>

      <Card v-if="turnover.byCategory.length" title="По категориям">
        <StatRow
          v-for="cat in turnover.byCategory"
          :key="cat.category"
          :label="cat.category"
          :value="formatMoney(cat.amount) + ' ₽ (' + formatNumber(cat.count) + ' шт)'"
        />
      </Card>

      <EmptyState v-else message="Нет данных по обороту за выбранный период" />
    </template>
  </div>
</template>
