<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useAdminStore } from '@/entities/admin/model';
import { Card, LoadingSpinner, EmptyState, StatRow } from '@/shared/ui';
import { PeriodFilter } from '@/features/period-filter';
import { formatNumber, getDateFrom } from '@/shared/lib/format';

const store = useAdminStore();

function loadData(days: number) {
  store.fetchStocks(getDateFrom(days));
}

onMounted(() => loadData(7));

interface GroupedArticle {
  article: string;
  category: string;
  rows: typeof store.stocks;
  totalQty: number;
  totalInWay: number;
}

const grouped = computed<GroupedArticle[]>(() => {
  const map = new Map<string, GroupedArticle>();
  for (const row of store.stocks) {
    if (!map.has(row.article)) {
      map.set(row.article, {
        article: row.article,
        category: row.category,
        rows: [],
        totalQty: 0,
        totalInWay: 0,
      });
    }
    const group = map.get(row.article)!;
    group.rows.push(row);
    group.totalQty += row.quantity;
    group.totalInWay += row.inWayToClient;
  }
  return Array.from(map.values());
});
</script>

<template>
  <div>
    <PeriodFilter @change="loadData" />

    <LoadingSpinner v-if="store.loading" />
    <EmptyState v-else-if="store.error" :message="store.error" />
    <EmptyState v-else-if="store.stocks.length === 0" message="Нет данных по остаткам" />

    <template v-else>
      <Card v-for="group in grouped" :key="group.article" :title="group.article">
        <div class="stock-meta">{{ group.category }}</div>
        <StatRow label="На складах" :value="formatNumber(group.totalQty)" suffix="шт" />
        <StatRow label="В пути к клиенту" :value="formatNumber(group.totalInWay)" suffix="шт" />

        <details v-if="group.rows.length > 1" class="stock-details">
          <summary>Склады ({{ group.rows.length }})</summary>
          <div v-for="row in group.rows" :key="row.nmId + row.warehouse" class="stock-wh">
            <span class="stock-wh__name">{{ row.warehouse }}</span>
            <span class="stock-wh__qty">{{ formatNumber(row.quantity) }} шт</span>
          </div>
        </details>
      </Card>
    </template>
  </div>
</template>

<style scoped>
.stock-meta {
  font-size: 12px;
  color: var(--tg-theme-hint-color, #999);
  margin-bottom: 8px;
}

.stock-details {
  margin-top: 10px;
  font-size: 13px;
}

.stock-details summary {
  cursor: pointer;
  color: var(--tg-theme-link-color, #2481cc);
  margin-bottom: 6px;
}

.stock-wh {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  border-bottom: 1px solid var(--tg-theme-secondary-bg-color, #f0f0f0);
}

.stock-wh:last-child {
  border-bottom: none;
}

.stock-wh__name {
  color: var(--tg-theme-text-color, #000);
}

.stock-wh__qty {
  color: var(--tg-theme-hint-color, #999);
}
</style>
