<template>
  <SharedPanel class="space-y-4">
    <div class="flex items-center justify-between ">
      <div class="flex items-center gap-4 cursor-pointer" @click="handleBackClick">
        <IconsLongRightArrow class="rotate-180 text-black"/>
        <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" label="Back" />
      </div>
      <div>
        <ElButton @click="handlePrintClick">
         <div class="flex items-center gap-2">
          <IconsPrint/>
          <SharedTypography tag="p" variant="body-small" label="Print" />
         </div>
        </ElButton>
      </div>
    </div>
    <OrderDetailContent/>
  </SharedPanel>
</template>

<script setup lang="ts">
import No from '~/components/icons/No.vue'
import useOrderComposable from '~/composables/order/use.order.composable'
import { ErrorNotification } from '~/helpers/notification'

const useAlertDialog = useAlertDialogStore()
const { variants, header: alertDialogHeader, onConfirm, isAlertDialogOpen, confirmBtnLabel } = storeToRefs(useAlertDialog)
const route = useRoute()
const router = useRouter()
const uid = route.params.slug as string
const useOrder = useOrderComposable()

const handleBackClick = () => {
  router.push('/order')
}

const handlePrintClick = () => {
  if(!route.params.slug){
    ErrorNotification({title: 'Order not Found!'})
    return 
  }
  router.push(`/order/${uid}/print`)
}

</script>

<style scoped>

</style>