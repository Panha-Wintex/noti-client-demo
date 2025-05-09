<template>
  <div class="bg-secondary-150 rounded-md p-4 space-y-4 flex-grow w-full">
    <div v-for="(result, index) in verifiedResults" :key="index" class="flex justify-between w-full">
      <SharedTypography tag="p" variant="body-small" :label="result.label" />
      <SharedTypography tag="p" variant="body-small" weight="medium" :label="String(result.value)" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Item } from '~/types/common/select.common';

interface Props {
  verifiedResults: Item<number>[]
}

const props = defineProps<Props>()
</script>
