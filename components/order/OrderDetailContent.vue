<template>
  <div :class="`grid bg-white ${print ? ' sm:grid-cols-5 sm:gap-4' : 'lg:grid-cols-5 lg:gap-4'}`">
    <div :class="`col-span-1 ${print && 'sm:col-span-2'}`">
      <CartSelectedPlan :plan="plan!" :sub-total="order.amount" :vat="order.vat" :grand-total="order.actual_price" />
    </div>
    <div :class="`col-span-1 space-y-4 ${print ? 'sm:col-span-3' : 'lg:col-span-4'}`">
      <div>
        <SharedTypography tag="p" variant="body-extra-medium" weight="medium" :label="$t('buyer_information')" />
        <hr class="my-4" />
        <div class="bg-secondary-150 p-3 rounded-lg">
          <SharedTypography tag="p" variant="body-small" :label="$t('sms.name')`: ${order.customer_name}`" />
          <SharedTypography tag="p" variant="body-small"
            :label="$t('tax_number') + `: ${order.customer_tax_number as string}`" />
          <SharedTypography tag="p" variant="body-small" :label="$t('address') + `: ${order.customer_address.line_1}`" />
          <SharedTypography tag="p" variant="body-small" :label="$t('profile.phone_num') + `: ${order.customer_phone}`" />
        </div>
      </div>

      <div>
        <SharedTypography tag="p" variant="body-extra-medium" weight="medium" :label="$t('invoice_slip')" />
        <hr class="my-4" />
        <div class="flex flex-col justify-center items-center space-y-4 py-4">
          <div class="flex text-left">
            <SharedTypography v-if="print || !allowUpdate" tag="p" variant="body-small" class=""
              :label="$t('payment_via') + `: ${paymentMethod}`"/>
            <SharedSelect v-else :label="$t('payment_method')" v-model="paymentMethodUid"
              :items="usePaymentMethod.paymentMethods.value.items.map((item) => { return { value: item.uid, label: item.name } })"
              class="!w-[250px] sm:!w-[350px] transition-all" 
            />
          </div>

          <img :src="order.slip_image || '/images/no-data.png'" alt="no_data"
            class="w-[250px] h-[360px] object-contain">

          <SharedTypography v-show="!order.slip_image" tag="p" variant="body-small" :label="$t('no_invoice_slip')" class="text-gray-400 pb-2" />
        </div>

        <div v-if="!print" class="flex flex-col items-center justify-center gap-4">
          <SharedUpload v-model:file-list="document" :request-data="requestData" variant="custom" :limit="1"
            :show-file-list="false" :before-upload="beforeUploadImage" accept=".jpg,.png,.jpeg" list-type="picture"
            button-width="200px">
            <SharedButton :disabled="!allowUpdate" :class="`!w-[250px] sm:!w-[350px] transition-all ${!allowUpdate && '!bg-secondary-500 !border-secondary-500'}`">
              <SharedTypography tag="p" variant="body-small" :label="`${order.slip_image ? $t('re_upload') : $t('upload')}`" />
            </SharedButton>
          </SharedUpload>

          <SharedButton v-if="order.status.toLowerCase() === 'pending'" variants="outline" @click="handleCancelClick" class="!w-[250px] sm:!w-[350px] transition-all">
            <SharedTypography tag="p" variant="body-small" :label="$t('cancel')" />
          </SharedButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck
import useOrderComposable from '~/composables/order/use.order.composable';
import usePaymentMethodComposable from '~/composables/payment/use.payment.method.composable';
import type { DocumentUploadType } from '~/types/common/document.common';
import type { PlanDTO } from '~/types/dto/plan/plan.dto';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import { useDebounceFn } from '@vueuse/core';
import { beforeUploadImage } from '~/helpers/upload';
import { errorNotification } from '~/helpers/notification';
import No from '../icons/No.vue';

interface Props {
  print?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  print: false
})

const requestData = {
  type: 'invoice' as DocumentUploadType
}

const { order, getById, document, paymentMethodUid, updateOrderSlip, reset, uid, cancel } = useOrderComposable()
const useAlertDialog = useAlertDialogStore()
const { variants, header: alertDialogHeader, onConfirm, isAlertDialogOpen, confirmBtnLabel } = storeToRefs(useAlertDialog)
const usePaymentMethod = usePaymentMethodComposable()
const plan = ref<PlanDTO>()
const router = useRouter()
const route = useRoute()
const { t } = useI18n();

if (route.params.slug) {
  uid.value = route.params.slug
} else {
  errorNotification('Order not Found!')
}

await getById()

const allowUpdate = computed(() => {
  const allow = order.value.status === 'PENDING' || order.value.status === 'REJECTED'
  return allow
})

const paymentMethod = computed<string>(() => {
  const { paymentMethods } = usePaymentMethod
  const { items } = paymentMethods.value
  const method = items.find((item) => item.uid === order.value.payment_method_uid)?.name
  return method ? method : ''
})

const onSuccess = async () => await getById()

const handleReuploadClick = () => {
  reupload.value = true
}

const handleCancelClick = () => {
  variants.value = 'delete'
  alertDialogHeader.value.title = t('notification.cancel_order')
  alertDialogHeader.value.icon = No
  onConfirm.value = async () => await cancel(uid.value, onSuccess)
  confirmBtnLabel.value = 'Cancel'
  isAlertDialogOpen.value = true
}

const initializePlan = async () => {
  await getById()
  plan.value = {
    uid: order.value.uid,
    currency: {
      uid: order.value.list_items[0].currency.uid,
      format: order.value.list_items[0].currency.format,
      code: order.value.list_items[0].currency.code,
      name: order.value.list_items[0].currency.name,
    },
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
}

await usePaymentMethod.get()
await initializePlan()

watch(
  [
    () => document,
    () => paymentMethodUid
  ],
  useDebounceFn(async () => {
    await updateOrderSlip(uid.value, onSuccess)
  }, DEFAULT_DEBOUNCE_MS),
  { deep: true }
)
</script>