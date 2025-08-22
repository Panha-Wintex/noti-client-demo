<template>
  <div :class="` bg-white space-y-6`">
    <div
      :class="[
        !print ? 'max-md:flex-col md:items-start' : 'items-start',
        'flex justify-between',
      ]"
    >
      <!-- <SharedSms2fly :size="'invoice'" class="bg-white text-black" /> -->
      <img
        :src="config?.logo.light"
        alt="dashboard"
        class="w-[200px] object-contain"
      />

      <div :class="[!print && 'max-md:items-end', 'flex flex-col']">
        <SharedTypography
          tag="h1"
          variant="headline-1"
          weight="bold"
          class="!text-[40px]"
          :label="$t('invoice')"
        />
        <div>
          <SharedTypography
            tag="h1"
            variant="headline-1"
            weight="bold"
            class="!text-[20px] text-right"
            :label="`${order?.company_name ?? '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-small"
            weight="medium"
            class="text-right"
            :label="`${order?.company_address?.line_1 ?? '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-small"
            weight="medium"
            class="text-right"
            :label="`${order?.company_email ?? '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-small"
            weight="medium"
            class="text-right"
            :label="`${order?.company_phone ?? '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-small"
            class="text-right"
            :label="$t('tax') + ` ${order?.company_tax_number as string ?? '--'}`"
          />
        </div>
      </div>
    </div>
    <hr />
    <div class="flex justify-between">
      <div>
        <SharedTypography
          tag="h1"
          variant="headline-1"
          weight="bold"
          class="!text-[20px] text-secondary-600"
          :label="$t('bill_to') + `:`"
        />
        <SharedTypography
          tag="h1"
          variant="headline-1"
          weight="bold"
          class="!text-[20px]"
          :label="`${order?.customer_name ?? '--'}`"
        />
        <SharedTypography
          tag="p"
          variant="body-small"
          weight="medium"
          :label="`${order?.customer_address?.line_1 ?? '--'}`"
        />
        <SharedTypography
          tag="p"
          variant="body-small"
          weight="medium"
          :label="`${order?.customer_email ?? '--'}`"
        />
        <SharedTypography
          tag="p"
          variant="body-small"
          weight="medium"
          :label="`${order?.customer_phone ?? '--'}`"
        />
        <SharedTypography
          tag="p"
          variant="body-small"
          :label="$t('tax') + ` ${order?.customer_tax_number as string ?? '--'}`"
        />
      </div>
      <div class="flex flex-col gap-y-5">
        <div class="flex flex-col">
          <shared-typography
            tag="h1"
            variant="headline-1"
            weight="bold"
            class="!text-[15px] text-right"
            :label="$t('invoice_number')"
          />
          <SharedTypography
            tag="p"
            variant="body-extra-medium"
            weight="normal"
            class="text-secondary-700 !text-[15px] text-right"
            :label="`#${order.invoice_key}`"
          />
        </div>
        <div class="flex flex-col">
          <shared-typography
            tag="h1"
            variant="headline-1"
            weight="bold"
            class="!text-[15px] text-right"
            :label="$t('issue_date')"
          />
          <shared-typography
            tag="span"
            weight="medium"
            variant="body-extra-small"
            class="text-secondary-700 !text-[15px] text-right"
            :label="dateAsFormat(order.issue_at)"
          />
        </div>
        <div class="flex flex-col">
          <shared-typography
            tag="h1"
            variant="headline-1"
            weight="bold"
            class="!text-[15px] text-right"
            :label="$t('due_date')"
          />
          <shared-typography
            tag="span"
            weight="medium"
            variant="body-extra-small"
            class="text-secondary-700 !text-[15px] text-right"
            :label="dateAsFormat(order.due_date)"
          />
        </div>
      </div>
    </div>

    <div
      class="border border-secondary-200 dark:border-slate-200 rounded-lg overflow-hidden"
    >
      <div
        class="bg-secondary-200 dark:bg-slate-700 px-4 py-1 grid grid-cols-6"
      >
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600/90 dark:text-white col-span-2"
          :label="$t('list')"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600/90 dark:text-white"
          :label="$t('credits')"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600/90 dark:text-white"
          :label="$t('status')"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600/90 dark:text-white"
          :label="$t('type')"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600/90 dark:text-white flex justify-end"
          :label="$t('amount')"
        />
      </div>
      <div v-for="item in order.list_items" class="px-4 py-1 grid grid-cols-6">
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600 dark:text-white col-span-2"
          :label="item.name"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600 dark:text-white"
          :label="item.credit"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600 dark:text-white"
          :label="item.type === 'DISCOUNT' ? '' : order.status"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600 dark:text-white"
          :label="item.type"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600 dark:text-white flex justify-end"
          :label="`${item.price}`"
        />
      </div>
    </div>
    <div class="flex justify-between gap-6">
      <div
        v-if="order.slip_image"
        class="w-full h-full flex flex-col items-center gap-2 border border-dashed p-4"
      >
        <shared-typography
          tag="span"
          variant="body-medium"
          weight="semibold"
          class="text-slate-600"
          :label="'Slip'"
        />
        <el-image
          style="width: 300px; height: 300px"
          :src="order.slip_image"
          :preview-src-list="[order.slip_image]"
          fit="cover"
          class="rounded"
          @load="handleImageLoad"
          @error="handleImageError"
        />
      </div>

      <OrderDialogPaymentDialog
        :banks="useBanks.paymentMethods.value.items"
        :order="order"
        v-else-if="order.status === 'PENDING' && !order.payment_method?.uid"
        @update="onSuccess"
      >
        <div
          :class="[
            !print && ' border-2 border-dashed',
            'w-full h-full flex flex-col items-center justify-center cursor-pointer',
          ]"
        >
          <img
            v-if="!print"
            :src="'/images/payment-method.png'"
            alt="payment-method"
            class="w-[250px] h-[100px] object-contain"
          />
          <SharedTypography
            v-if="!print"
            tag="p"
            variant="body-small"
            weight="semibold"
            :label="$t('add_payment_method')"
          />
        </div>
      </OrderDialogPaymentDialog>
      <div class="w-full flex justify-end">
        <div>
          <div
            class="lg:w-[300px] border border-secondary-200 dark:border-slate-200 rounded-lg px-4 py-3 space-y-3"
          >
            <div class="flex justify-between gap-20">
              <shared-typography
                tag="span"
                variant="body-extra-small"
                class="text-slate-600 dark:text-white flex justify-end"
                :label="$t('total_before_vat')"
              />
              <shared-typography
                tag="span"
                weight="bold"
                variant="body-extra-small"
                class="text-slate-600 dark:text-white flex justify-end"
                :label="`${order.amount}`"
              />
            </div>

            <div class="flex justify-between gap-20">
              <shared-typography
                tag="span"
                variant="body-extra-small"
                class="text-slate-600 dark:text-white"
                :label="$t('discount_before_vat')"
              />
              <shared-typography
                tag="span"
                weight="bold"
                variant="body-extra-small"
                class="text-slate-600 dark:text-white"
                :label="`${order.discount}`"
              />
            </div>

            <div class="flex justify-between gap-20">
              <shared-typography
                tag="span"
                variant="body-extra-small"
                class="text-slate-600 dark:text-white flex justify-end"
                :label="$t('sm_vat') + ` ${config?.vat?.display || ''}`"
              />
              <shared-typography
                tag="span"
                weight="bold"
                variant="body-extra-small"
                class="text-slate-600 dark:text-white"
                :label="`${order.vat}`"
              />
            </div>

            <div class="bg-primary-400 text-white -mx-2 p-3 rounded-lg">
              <div class="flex justify-between gap-20">
                <shared-typography
                  tag="span"
                  variant="body-extra-small"
                  class=""
                  :label="$t('net_amount')"
                />
                <shared-typography
                  tag="span"
                  weight="bold"
                  variant="body-extra-small"
                  class=""
                  :label="`${order.actual_price}`"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="order.payment_method?.type" class="flex justify-between">
      <div
        class="flex flex-col"
        v-if="order.payment_method?.type == 'BANK_TRANSFERS'"
      >
        <shared-typography
          tag="span"
          weight="bold"
          variant="body-extra-small"
          class="text-slate-600 !text-[16px]"
          :label="$t('order_detail.payment_method')"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600"
          :label="order.payment_method.options.fullname"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600"
          :label="order.payment_method.options.provider"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600"
          :label="order.payment_method.options.provider_detail"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600"
          :label="order.payment_method.options.key"
        />
      </div>
      <div class="flex flex-col" v-else-if="order.payment_method?.type">
        <shared-typography
          tag="span"
          weight="bold"
          variant="body-extra-small"
          class="text-slate-600 !text-[16px]"
          :label="$t('order_detail.payment_method')"
        />
        <shared-typography
          tag="span"
          weight="semibold"
          variant="body-extra-small"
          class="text-slate-600"
          :label="`${order.payment_method.name}`"
        />
      </div>
      <div v-if="!print && order.status == 'PENDING'">
        <OrderDialogPaymentDialog
          :banks="useBanks.paymentMethods.value.items"
          :order="order"
          @update="onSuccess"
        >
          <ElButton class="!bg-[#ebf5ff] !border-[#c5e1ff] !text-[#409eff]">
            <div class="flex items-center gap-2">
              <img
                :src="'/images/payment-method.png'"
                alt="payment-method"
                class="w-[30px] h-[30px] object-contain"
              />
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="$t('order_detail.change_payment_method')"
              />
            </div>
          </ElButton>
        </OrderDialogPaymentDialog>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import useOrderComposable from "~/composables/order/use.order.composable";
import useBanksComposable from "~/composables/payment/use.payment.method.composable";

import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import { useDebounceFn } from "@vueuse/core";
import { dateAsFormat } from "~/helpers/time";
import type { ConfigDTO } from "~/types/dto/default/config.dto";

interface Props {
  print?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  print: false,
});
const emit = defineEmits(["orderInfo"]);

const { order, getById, document, updateOrderSlip, reset } =
  useOrderComposable();
const useBanks = useBanksComposable();
const route = useRoute();
const { config } = useWebConfigStore();
const uid = route.params.slug as string;

// State for tracking image loading
const isImageLoaded = ref(false);
const isDataReady = ref(false);

/**
 * Function to handle when image is loaded
 */
const handleImageLoad = () => {
  isImageLoaded.value = true;
  checkAndPrint();
};

/**
 * Function to handle when image fails to load
 */
const handleImageError = () => {
  console.warn("Slip image failed to load");
  isImageLoaded.value = true; // Continue printing even if image fails to load
  checkAndPrint();
};

/**
 * Check and print when everything is ready
 */
const checkAndPrint = () => {
  if (props.print && isDataReady.value) {
    // If there's no slip image or image is loaded, proceed to print
    if (!order.value?.slip_image || isImageLoaded.value) {
      nextTick(() => {
        window.print();
      });
    }
  }
};

const onSuccess = async () => await getById(uid);

// Load initial data
const loadInitialData = async () => {
  try {
    await Promise.all([getById(uid), useBanks.get()]);
    isDataReady.value = true;
  } catch (error) {
    console.error("Failed to load initial data:", error);
    isDataReady.value = true;
    checkAndPrint(); // Continue printing even if there's an error
  }
};

await loadInitialData();

watch(
  () => document,
  useDebounceFn(
    async () => await updateOrderSlip(uid, onSuccess),
    DEFAULT_DEBOUNCE_MS
  ),
  { deep: true }
);

onMounted(() => {
  emit("orderInfo", order.value);

  // If data is ready, check for printing
  if (isDataReady.value) {
    checkAndPrint();
  }
});
</script>
