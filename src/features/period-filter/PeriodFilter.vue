<script setup lang="ts">
import { PeriodFilter as BasePeriodFilter } from '@/shared/ui';

const emit = defineEmits<{
  change: [days: number];
}>();

function onPeriodChange(days: number) {
  emit('change', days);
}
</script>

<template>
  <BasePeriodFilter @change="onPeriodChange" />
</template>
