<template>
  <SharedPanel>
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
      <SharedTypography :label="$t('menu.order')" weight="medium" tag="h1" variant="body-extra-medium" />
      <div class="flex md:justify-end">
        <SharedInput :prefixIcon="Search" v-model="useOrder.query.value.q" class="!w-[280px]" />
      </div>
    </div>
    <OrderTable
      :loading="useOrder.status.value"
      :data="useOrder.orders.value.items" 
      @view="handleViewClick" 
      @cancel="handleCancelClick"
    />
    <SharedPagination 
      v-model:currentPage="useOrder.query.value.page" 
      v-model:rows="useOrder.query.value.limit"
      :pageSize="useOrder.query.value.limit" 
      :total="useOrder.orders.value.total"
    />
  </SharedPanel>
</template>

<script setup lang="ts">
import No from '~/components/icons/No.vue';
import Search from '~/components/icons/Search.vue';
import useOrderComposable from '~/composables/order/use.order.composable';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';

const { t } = useI18n();
const useOrder = useOrderComposable()
const localePath = useLocalePath();
const router = useRouter()
const useAlertDialog = useAlertDialogStore()
const { variants, header: alertDialogHeader, onConfirm, isAlertDialogOpen, confirmBtnLabel } = storeToRefs(useAlertDialog)
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

const handleViewClick = (uid: string) => {
  router.push(localePath(`/order/${uid}`))
}

const handleCancelClick = (uid: string) => {
  variants.value = 'delete'
  alertDialogHeader.value.title = t('notification.cancel_order')
  alertDialogHeader.value.icon = No
  onConfirm.value = async () => await useOrder.cancel(uid, async () => {
    loading.value = true
    await useOrder.get()
    loading.value = false
  })
  confirmBtnLabel.value = 'Cancel'
  isAlertDialogOpen.value = true
}

loading.value = true
await useOrder.get()
loading.value = false

watch(
  () => useOrder.query,
  useDebounceFn(async () => await useOrder.get(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);

</script>

<style scoped></style>