<template>
  <div :class="`grid bg-white ${print ? ' sm:grid-cols-5 sm:gap-4' : 'lg:grid-cols-5 lg:gap-4'}`">
    <div :class="`col-span-1 ${print && 'sm:col-span-2'}`">
      <CartSelectedPlan :plan="plan!" :sub-total="order.amount" :vat="order.vat" :grand-total="order.actual_price" />
    </div>
    <div :class="`col-span-1 space-y-4 mt-4 md:mt-0 ${print ? 'sm:col-span-3' : 'lg:col-span-4'}`">
      <div>
        <SharedTypography tag="p" variant="body-extra-medium" weight="medium" :label="$t('buyer_information')" />
        <hr class="my-4" />
        <div class="flex flex-col gap-4 md:flex-row md:justify-between md:gap-0 bg-secondary-150 p-3 rounded-lg">
          <div>
            <SharedTypography tag="p" variant="body-small" :label="`Name: ${order?.customer_name ?? '--'}`" />
            <SharedTypography tag="p" variant="body-small" :label="`Email: ${order?.customer_email ?? '--'}`" />
            <SharedTypography tag="p" variant="body-small"
              :label="`Tax Number: ${order?.customer_tax_number as string ?? '--'}`" />
            <SharedTypography tag="p" variant="body-small" :label="`Address: ${order?.customer_address?.line_1 ?? '--'}`" />
            <SharedTypography tag="p" variant="body-small" :label="`Phone: ${order?.customer_phone ?? '--'}`" />
          </div>

          <div>
            <SharedTypography tag="p" variant="body-small" :label="`Company name: ${order?.company_name ?? '--'}`" />
            <SharedTypography tag="p" variant="body-small" :label="`Company address: ${order?.company_address?.line_1 ?? '--'}`" />
            <SharedTypography tag="p" variant="body-small" :label="`Company email: ${order?.company_email ?? '--'}`" />
            <SharedTypography tag="p" variant="body-small" :label="`Company phone: ${order?.company_phone ?? '--'}`" />
          </div>
        </div>
      </div>

      <div>
        <SharedTypography tag="p" variant="body-extra-medium" weight="medium" :label="$t('invoice_slip')" />
        <hr class="my-4" />
        <div class="flex flex-col justify-center items-center space-y-4 py-4">
          <div :class="`flex gap-4 ${bank && 'flex-col md:flex-row md:justify-between w-full'}`">
            <div>
              <SharedTypography v-if="print || !allowUpdate" tag="p" variant="body-small" class=""
              :label="`Payment via: ${bank ?? ''}`" />
              <SharedSelect 
                v-else
                :label="$t('payment_method')" 
                v-model="bank"
                :items="bankOptions"
                class="!w-[200px] sm:!w-[300px] transition-all" 
              />
            </div>

            <div v-show="bank" class="bg-secondary-150 p-4 rounded-lg">
              <SharedTypography tag="p" variant="body-small" :label="`Account Name: ${bank?.acc_name}`" />
              <SharedTypography tag="p" variant="body-small" :label="`Account Number: ${bank?.acc_number}`" />
              <SharedTypography tag="p" variant="body-small" :label="`Bank: ${bank?.bank_name}`" />
              <SharedTypography tag="p" variant="body-small" :label="`Branch: ${bank?.bank_branch}`" />
            </div>
          </div>

          <img :src="order.slip_image || '/images/no-data.png'" alt="no_data"
            class="w-[250px] h-[360px] object-contain">

          <SharedTypography v-show="!order.slip_image" tag="p" variant="body-small" :label="$t('no_invoice_slip')"
            class="text-gray-400 pb-2" />
        </div>

        <div v-if="!print" class="flex items-center justify-end gap-4">
          <SharedUpload v-model:file-list="document" :request-data="requestData" variant="custom" :limit="1"
            :show-file-list="false" :before-upload="beforeUploadImage" accept=".jpg,.png,.jpeg" list-type="picture"
            button-width="200px">
            <SharedButton :disabled="!allowUpdate"
              :class="`!w-[150px] sm:!w-[150px] transition-all ${!allowUpdate && '!bg-secondary-500 !border-secondary-500'}`">
              <SharedTypography tag="p" variant="body-small" :label="`${order.slip_image ? 'Re-upload' : 'Upload'}`" />
            </SharedButton>
          </SharedUpload>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import useOrderComposable from '~/composables/order/use.order.composable';
import usePaymentMethodComposable from '~/composables/payment/use.payment.method.composable';
import type { DocumentUploadType } from '~/types/common/document.common';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import { useDebounceFn } from '@vueuse/core';
import { beforeUploadImage } from '~/helpers/upload';
import type { BankDTO } from '~/types/dto/order/bank.dto';

interface Props {
  print?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  print: false
})

const requestData = {
  type: 'invoice' as DocumentUploadType
}

const {
  order,
  getById,
  document,
  paymentMethodUid,
  updateOrderSlip,
  reset,
  cancel,
  getBankInfo,
  banks
} = useOrderComposable()
const useAlertDialog = useAlertDialogStore()
const { variants, header: alertDialogHeader, onConfirm, isAlertDialogOpen, confirmBtnLabel } = storeToRefs(useAlertDialog)
const usePaymentMethod = usePaymentMethodComposable()
// const router = useRouter()
const route = useRoute()
const { t } = useI18n();
const bank = ref<BankDTO>()

const uid = route.params.slug as string

const allowUpdate = computed(() => {
  const allow = order.value.status === 'PENDING' || order.value.status === 'REJECTED'
  return allow
})

// const paymentMethod = computed<string>(() => {
//   const { paymentMethods } = usePaymentMethod
//   const { items } = paymentMethods.value
//   const method = items.find((item) => item.uid === order.value.payment_method_uid)?.name
//   return method ? method : ''
// })

const bankOptions = computed(() => {
  return banks.value.map((bank) => ({label: bank.bank_name, value: bank}))
}) 

const plan = computed(() => {
  return {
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
})

const onSuccess = async () => await getById(uid)

// const handleReuploadClick = () => {
//   reupload.value = true
// }


await getById(uid)
await getBankInfo()
// await usePaymentMethod.get()

watch(
  () => document,
  useDebounceFn(async () => await updateOrderSlip(uid, onSuccess), DEFAULT_DEBOUNCE_MS),
  { deep: true }
)
</script>