<template>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white">
    <div >
      <CartSelectedPlan :plan="plan!" :sub-total="order.amount" :vat="order.vat"  :grand-total="order.actual_price"/>
    </div>
    <div class="sm:col-span-2 space-y-4">
      <div>
        <SharedTypography tag="p" variant="body-extra-medium" weight="medium" label="Buyer Information"/>
        <hr class="my-4"/>
        <div class="bg-secondary-150 p-3 rounded-lg">
          <SharedTypography tag="p" variant="body-small" :label="`Name: ${order.customer_name}`"/>
          <SharedTypography tag="p" variant="body-small" :label="`Tax Number: ${order.customer_tax_number as string}`"/>
          <SharedTypography tag="p" variant="body-small" :label="`Address: ${order.customer_address.line_1}`"/>
          <SharedTypography tag="p" variant="body-small" :label="`Phone: ${order.customer_phone}`"/>
        </div>
      </div>

      <div>
        <SharedTypography tag="p" variant="body-extra-medium" weight="medium" label="Invoice Slip"/>
        <hr class="my-4"/>
        <div class="flex justify-center items-center py-[36px]">
          <div v-if="allowReupload && reupload" class="flex flex-col items-center text-center space-y-2">
            <SharedSelect 
              v-show="(document ?? [])[0]?.name"
              label="Payment Method"
              v-model="paymentMethodUid"
              :items="usePaymentMethod.paymentMethods.value.items.map((item) => {return {value: item.uid, label: item.name}})"
            />

            <img 
              :src="document[0]?.response?.data[0]?.signedUrl || '/images/no-data.png'" 
              alt="no_data"
              class="w-[250px] h-[360px] object-contain"
            >
            
            <div>
              <SharedTypography 
                v-show="!document[0]?.response?.data[0]?.signedUrl" 
                tag="p" 
                variant="body-small" 
                :label="`You don't have invoice slip yet.`" 
                class="text-gray-400 pb-2"
              />

              <div>
                <SharedUpload 
                  v-model:file-list="document"
                  :request-data="requestData"
                  variant="Button" 
                  :button-label="order.slip_image ? 'Re-upload' : 'Upload'"
                  class="w-full"
                  :limit="1"
                  :show-file-list="false"
                  :before-upload="beforeUploadImage"
                  accept=".jpg,.png,.jpeg"
                  list-type="picture"
                />
              </div>  
            </div>
          </div>
          <div v-else class="relative flex flex-col justify-center items-center">

            <div class="w-full text-left">
              <SharedTypography tag="p" variant="body-small" class="" :label="`Payment via: ${paymentMethod}`"/>
            </div>

            <img 
              :src="order.slip_image || '/images/no-data.png'" 
              alt="no_data"
              class="w-[250px] h-[360px] object-contain"
            >

            <div v-show="allowReupload && !order.slip_image" class="flex flex-col items-center">
              <SharedTypography 
                v-show="!document[0]?.response?.data[0]?.signedUrl" 
                tag="p" 
                variant="body-small" 
                :label="`You don't have invoice slip yet.`" 
                class="text-gray-400 pb-2"
              />

              <div>
                <SharedUpload 
                  v-model:file-list="document"
                  :request-data="requestData"
                  variant="Button" 
                  :button-label="order.slip_image ? 'Re-upload' : 'Upload'"
                  class="w-full"
                  :limit="1"
                  :show-file-list="false"
                  :before-upload="beforeUploadImage"
                  accept=".jpg,.png,.jpeg"
                  list-type="picture"
                />
              </div>  
            </div>

            <div 
              v-show="allowReupload && order.slip_image && !print"
              @click="handleReuploadClick"
              class="absolute -top-[16px] -right-[32px] rounded-full bg-secondary-150 w-[35px] h-[35px] flex justify-center items-center cursor-pointer hover:bg-secondary-200">
              <IconsCross class="transition-all hover:scale-110"/>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="!print" class="sm:col-span-3 flex">
      <SharedButton variants="outline" @click="handleBackClick">
        <SharedTypography tag="p" variant="body-small" :label="`Back`"/>
      </SharedButton>

      <SharedButton class="bg-primary-300" @click="handlePrintClick">
        <SharedTypography tag="p" variant="body-small" :label="`Print`"/>
      </SharedButton>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck
import useOrderComposable from '~/composables/order/use.order.composable';
import usePaymentMethodComposable from '~/composables/payment/use.payment.method.composable';
import type { DocumentUploadType } from '~/types/common/document.common';
import type { PlanDTO } from '~/types/dto/plan/plan.dto';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce';
import { useDebounceFn } from '@vueuse/core';
import { beforeUploadImage } from '~/helpers/upload';

interface Props {
  print?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  print: false
})

const requestData = {
  type: 'invoice' as DocumentUploadType
}

const { order, getById, document, paymentMethodUid, updateOrderSlip, reset, uid } = useOrderComposable()
const usePaymentMethod = usePaymentMethodComposable()
const plan = ref<PlanDTO>()
const dialogStore = useDialogStore()
const { isDialogOpen } = storeToRefs(dialogStore)
const reupload = ref<boolean>(false)
const router = useRouter()
const allowReupload = computed(() => {
  const allow = order.value.status === 'PENDING' || order.value.status === 'REJECTED'
  return allow
})

const paymentMethod = computed<string>(() => {
  const { paymentMethods } = usePaymentMethod
  const { items } = paymentMethods.value
  const method = items.find((item) => item.uid === order.value.payment_method_uid)?.name
  return method ? method : ''
})

reset()
const onSuccess = async() => await getById()
await usePaymentMethod.get()
await getById()
plan.value = {
    uid: order.value.uid,
    currency_uid: '',
    current_price: Number(order.value.actual_price),
    name: order.value.list_items[0].name,
    description: order.value.list_items[0].description,
    is_popular: false,
    options: {
      api_access: true,
      maximum_sender: order.value.list_items[0].options.maximum_sender,
      per_unit_price: order.value.list_items[0].options.per_unit_price,
      sms_max: Number(order.value.list_items[0].credit),
      expired_in: order.value.list_items[0].options.expired_in,
      expired_in_unit: order.value.list_items[0].options.expired_in_unit
  }
}

const handleReuploadClick = () => {
  reupload.value = true
}

const handleBackClick = () => {
  if(reupload.value === true){
    reupload.value = false
    return
  }
  isDialogOpen.value = false
}

const handlePrintClick = () => {
  isDialogOpen.value = false
  router.push('/order-list/print')
}

watch(
  [() => document, () => paymentMethodUid, () => router.currentRoute.value.path, () => props.print], 
  useDebounceFn(async() => {
    if (router.currentRoute.value.path.includes('/print') || props.print === true) {
      return
    }
    await updateOrderSlip(uid.value, onSuccess)
  }, DEFAULT_DEBOUNCE_MS),
  { deep: true }
)

</script>

<style scoped>

</style>