<template>
  <div @click="useDialog.toggleDialog()" class="w-full">
    <slot />
  </div>
  <el-dialog
    v-model="useDialog.isDialogActive.value"
    append-to-body
    style="border-radius: 10px; max-width: 640px; width: 90%"
  >
    <template #header>
      <div class="flex flex-col gap-1">
        <shared-typography
          tag="span"
          variant="body-extra-medium"
          weight="semibold"
          :label="'Select payment method'"
          class="text-slate-600"
        />
        <shared-typography
          tag="span"
          variant="body-small"
          weight="normal"
          :label="'Preferred method with secure transactions.'"
          class="text-secondary-800"
        />
      </div>
    </template>

    <div class="grid grid-cols-9 gap-x-3 px-4 pt-1">
      <div class="col-span-4 space-y-2">
        <el-radio-group v-model="bank" class="w-full">
          <div
            v-for="item in banks"
            :key="item.acc_name"
            class="w-full border rounded-xl p-4"
          >
            <el-radio :value="item.type">
              <div class="flex gap-x-2 items-center">
                <img
                  :src="'/images/mobile-banking.png'"
                  alt="mobile-banking"
                  class="w-[40px] h-[40px] object-contain"
                />
                <shared-typography
                  tag="span"
                  variant="body-extra-medium"
                  weight="semibold"
                  :label="'Bank Transfer'"
                />
              </div>
            </el-radio>
          </div>
        </el-radio-group>
        <div
          v-if="bank"
          class="bg-secondary-150 rounded-lg flex items-center gap-3 px-4 py-3 mt-2"
        >
          <img
            :src="banks.filter((e) => e.type == bank)[0].bank_logo"
            class="object-contain w-[50px] h-[50px] outline outline-secondary-400/70 rounded-full"
          />
          <div class="flex flex-col">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="semibold"
              :label="banks.filter((e) => e.type == bank)[0].bank_name"
            />
            <shared-typography
              tag="span"
              variant="mini"
              weight="semibold"
              :label="banks.filter((e) => e.type == bank)[0].bank_branch"
            />
            <shared-typography
              tag="span"
              variant="mini"
              weight="semibold"
              class="text-primary-500"
              :label="banks.filter((e) => e.type == bank)[0].acc_name"
            />
            <shared-typography
              tag="span"
              variant="body-medium"
              weight="bold"
              class="text-primary-500"
              :label="banks.filter((e) => e.type == bank)[0].acc_number"
            />
          </div>
        </div>
        <shared-file
          v-if="bank"
          accept=" .jpg, .png, .jpeg"
          description=""
          v-model:image="ruleFile"
        />
      </div>

      <div class="col-span-5">
        <CartPayMethod
          :plan="plan!"
          :sub-total="order.amount"
          :vat="order.vat"
          :grand-total="order.actual_price"
        />
      </div>
    </div>

    <div class="mt-4 flex items-center gap-2 px-4">
      <el-button
        type="default"
        @click="
          () => {
            useDialog.toggleDialog();
          }
        "
        class="w-full"
        size="large"
      >
        <shared-typography
          tag="span"
          variant="body-medium"
          weight="semibold"
          :label="$t('cancel')"
        />
      </el-button>
      <el-button type="primary" class="w-full" size="large">
        <shared-typography
          tag="span"
          variant="body-medium"
          weight="semibold"
          :label="$t('confirm')"
        />
      </el-button>
    </div>
  </el-dialog>
</template>

<script lang="ts" setup>
import { CartPayMethod } from "#components";
import useDialogComposable from "~/composables/shared/use-dialog";
import type { BankDTO } from "~/types/dto/order/bank.dto";
import type { OrderDetailDTO } from "~/types/dto/order/order.dto";

const props = defineProps({
  onCreateSuccess: {
    type: Function,
    default: () => {},
  },
  banks: {
    type: Object as PropType<BankDTO[]>,
    required: true,
  },
  order: {
    type: Object as PropType<OrderDetailDTO>,
    required: true,
  },
});

const emit = defineEmits(["cancel"]);

const useDialog = useDialogComposable();

// const banks = ref<BankDTO[]>([]);
const bank = ref();
const ruleFile = ref<File | null>(null);

watch(useDialog.isDialogActive, () => {
  bank.value = "";
});

const plan = computed(() => {
  return {
    uid: props.order.uid,
    currency: {
      uid: props.order.list_items[0].currency.uid,
      format: props.order.list_items[0].currency.format,
      code: props.order.list_items[0].currency.code,
      name: props.order.list_items[0].currency.name,
    },
    currency_uid: "",
    current_price: Number(props.order.actual_price),
    name: props.order.list_items[0].name,
    description: props.order.list_items[0].description,
    is_popular: false,
    options: {
      api_access: true,
      maximum_sender: props.order.list_items[0].options.maximum_sender,
      per_unit_price: props.order.list_items[0].options.per_unit_price,
      sms_max: Number(props.order.list_items[0].credit),
      expired_in: props.order.list_items[0].options.expired_in,
      expired_in_unit: props.order.list_items[0].options.expired_in_unit,
    },
  };
});
</script>
