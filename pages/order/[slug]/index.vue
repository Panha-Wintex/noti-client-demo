<template>
  <SharedPanel class="space-y-4">
    <div class="flex items-center justify-between ">
      <div class="flex items-center gap-4 cursor-pointer" @click="handleBackClick">
        <IconsLongRightArrow class="rotate-180 text-black"/>
        <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" :label="$t('back')" />
      </div>
      <div class="flex justify-end items-center">
        <ElButton @click="handlePrintClick" class="!h-[30px]">
         <div class="flex items-center gap-2">
          <IconsPrint/>
          <SharedTypography tag="p" variant="body-small" :label="$t('print')" />
         </div>
        </ElButton>

        <SharedButton 
          v-if="order.status.toLowerCase() === 'pending'" 
          @click="handleCancelClick"
          class="transition-all !bg-red-500 !outline-none !border-none !h-[30px]"
        >
            <IconsNo class="text-white"/>
        </SharedButton>
      </div>
    </div>
    <OrderDetailContent/>
  </SharedPanel>
</template>

<script setup lang="ts">
import No from '~/components/icons/No.vue';
import useOrderComposable from '~/composables/order/use.order.composable';
import { errorNotification } from '~/helpers/notification'

const route = useRoute()
const localePath = useLocalePath();
const router = useRouter()
const { t } = useI18n();
const {
  order,
  cancel,
  getById
} = useOrderComposable()

const uid = route.params.slug as string

const useAlertDialog = useAlertDialogStore()
const { variants, header: alertDialogHeader, onConfirm, isAlertDialogOpen, confirmBtnLabel } = storeToRefs(useAlertDialog)
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

const handleBackClick = () => {
  router.push(localePath('/order'))
}

const handlePrintClick = () => {
  if(!route.params.slug){
    errorNotification({title: 'Order not Found!'})
    return 
  }
  router.push(localePath(`/order/${uid}/print`))
}

const handleCancelClick = () => {
  variants.value = 'delete'
  alertDialogHeader.value.title = t('notification.cancel_order')
  alertDialogHeader.value.icon = No
  onConfirm.value = async () => await cancel(uid, async () => { await router.push(localePath(`/order`)) })
  confirmBtnLabel.value = 'Cancel'
  isAlertDialogOpen.value = true
}

loading.value = true
await getById(uid)
loading.value = false

</script>

<style scoped>

</style>