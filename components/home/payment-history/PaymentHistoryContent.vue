<template>
  <div>
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
      <SharedTypography :label="$t('home.payment_history')" weight="medium" tag="h1" variant="body-extra-medium" />
      <div class="flex md:justify-end">
        <SharedInput :prefixIcon="Search" v-model="query.q" class="!w-[280px]"/>
      </div>
    </div>
    <PaymentHistoryTable :status="status" :data="creditLogs.items"/>
    <SharedPagination v-show="creditLogs.items.length > 0" v-model:current-page="query.page" v-model:rows="query.limit"
      :pageSize="creditLogs.limit" :total="creditLogs.total" />
  </div>
</template>

<script setup lang="ts">
import Search from '~/components/icons/Search.vue';
import PaymentHistoryTable from './PaymentHistoryTable.vue';
import useCreditLogComposable from '~/composables/payment/use.credit.log.composable';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';

const { status, creditLogs, query, get } = useCreditLogComposable()
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

loading.value = true
await get()
loading.value = false

watch(
  () => query,
  useDebounceFn(async () => await get(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);

</script>
