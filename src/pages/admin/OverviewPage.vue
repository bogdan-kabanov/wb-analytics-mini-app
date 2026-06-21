<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAdminStore } from '@/entities/admin/model';
import { Card, LoadingSpinner, EmptyState } from '@/shared/ui';
import { formatMoney } from '@/shared/lib/format';

const store = useAdminStore();
const router = useRouter();

onMounted(() => {
  store.fetchCreators();
});

function statusLabel(status: string): string {
  switch (status) {
    case 'active': return 'Активен';
    case 'pending': return 'Ожидает';
    case 'blocked': return 'Заблокирован';
    default: return status;
  }
}

function statusClass(status: string): string {
  switch (status) {
    case 'active': return 'status--active';
    case 'pending': return 'status--pending';
    case 'blocked': return 'status--blocked';
    default: return '';
  }
}

function openCreator(tgId: string) {
  router.push(`/admin/creator/${tgId}`);
}
</script>

<template>
  <div>
    <LoadingSpinner v-if="store.loading" />
    <EmptyState v-else-if="store.error" :message="store.error" />
    <EmptyState v-else-if="store.creators.length === 0" message="Нет креаторов" />

    <template v-else>
      <Card
        v-for="creator in store.creators"
        :key="creator.tgId"
        @click="openCreator(creator.tgId)"
      >
        <div class="creator-row">
          <div class="creator-row__info">
            <div class="creator-row__name">{{ creator.name }}</div>
            <div class="creator-row__meta">
              <span :class="statusClass(creator.status)">{{ statusLabel(creator.status) }}</span>
              <span>·</span>
              <span>{{ creator.daysInTeam }} дн.</span>
              <span>·</span>
              <span>{{ creator.commissionPercent }}%</span>
            </div>
          </div>
          <div class="creator-row__paid">
            {{ formatMoney(creator.totalPaid) }} ₽
          </div>
        </div>
      </Card>
    </template>
  </div>
</template>

<style scoped>
.creator-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}

.creator-row__info {
  flex: 1;
}

.creator-row__name {
  font-size: 15px;
  font-weight: 600;
  color: var(--tg-theme-text-color, #000);
}

.creator-row__meta {
  display: flex;
  gap: 6px;
  margin-top: 4px;
  font-size: 12px;
  color: var(--tg-theme-hint-color, #999);
}

.creator-row__paid {
  font-size: 14px;
  font-weight: 600;
  color: var(--tg-theme-text-color, #000);
}

.status--active {
  color: #2e7d32;
}

.status--pending {
  color: #f57f17;
}

.status--blocked {
  color: #c62828;
}
</style>
