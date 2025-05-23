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
            :key="item.name"
            class="w-full mt-2 border rounded-xl"
          >
            <el-radio :value="item.type" class="w-full !h-full p-4">
              <div class="flex gap-x-2 items-center">
                <img
                  :src="item.options.logo"
                  alt="mobile-banking"
                  class="w-[40px] h-[40px] object-contain"
                />

                <shared-typography
                  tag="span"
                  variant="body-extra-medium"
                  weight="semibold"
                  :label="item.name"
                />
              </div>
            </el-radio>
            <div
              v-if="item.type == 'BANK_TRANSFERS' && bank == 'BANK_TRANSFERS'"
              class="px-4 pb-4"
            >
              <div
                class="bg-secondary-150 rounded-lg flex items-center gap-3 px-4 py-3"
              >
                <div class="flex flex-col">
                  <shared-typography
                    tag="span"
                    variant="mini"
                    weight="semibold"
                    :label="
                      banks.filter((e) => e.type == bank)[0].options
                        .provider_detail
                    "
                  />
                  <shared-typography
                    tag="span"
                    variant="mini"
                    weight="semibold"
                    class="text-primary-500"
                    :label="
                      banks.filter((e) => e.type == bank)[0].options.fullname
                    "
                  />
                  <shared-typography
                    tag="span"
                    variant="body-medium"
                    weight="bold"
                    class="text-primary-500"
                    :label="banks.filter((e) => e.type == bank)[0].options.key"
                  />
                </div>
              </div>
            </div>
          </div>
        </el-radio-group>
        <shared-file
          v-if="bank == 'BANK_TRANSFERS'"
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
      <el-button
        @click="handleSubmit()"
        type="primary"
        class="w-full"
        size="large"
        :loading="
          useUpload.status.value == 'loading' ||
          useUploadSlip.status.value == 'loading'
        "
      >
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
import type { OrderDetailDTO } from "~/types/dto/order/order.dto";
import type { PaymentMethodDTO } from "~/types/dto/payment/payment.dto";
import useUploadComposable from "~/composables/upload/use.upload.composable";
import type { UploadDTO } from "~/types/dto/upload/upload";
import useUploadSlipComposable from "~/composables/order/use.upload.composable";

const props = defineProps({
  onCreateSuccess: {
    type: Function,
    default: () => {},
  },
  banks: {
    type: Object as PropType<PaymentMethodDTO[]>,
    required: true,
  },
  order: {
    type: Object as PropType<OrderDetailDTO>,
    required: true,
  },
});

const emit = defineEmits(["cancel", "update"]);

const useDialog = useDialogComposable();
const useUpload = useUploadComposable();
const useUploadSlip = useUploadSlipComposable();
const route = useRoute();

const bank = ref();
const ruleFile = ref<File | null>(null);

watch(useDialog.isDialogActive, () => {
  bank.value = "";
});

const plan = computed(() => {
  return {
    uid: props.order.uid,
    currency: {
      uid: props.order.list_items ? props.order.list_items[0].currency.uid : "",
      format: props.order.list_items
        ? props.order.list_items[0].currency.format
        : "",
      code: !props.order.list_items
        ? ""
        : props.order.list_items[0].currency.code,
      name: !props.order.list_items
        ? ""
        : props.order.list_items[0].currency.name,
    },
    currency_uid: "",
    current_price: Number(
      !props.order.list_items ? "" : props.order.actual_price
    ),
    name: !props.order.list_items ? "" : props.order.list_items[0].name,
    description: !props.order.list_items
      ? ""
      : props.order.list_items[0].description,
    is_popular: false,
    options: {
      api_access: true,
      maximum_sender: !props.order.list_items
        ? 0
        : props.order.list_items[0].options.maximum_sender,
      per_unit_price: !props.order.list_items
        ? 0
        : props.order.list_items[0].options.per_unit_price,
      sms_max: Number(
        !props.order.list_items ? "" : props.order.list_items[0].credit
      ),
      expired_in: !props.order.list_items
        ? 0
        : props.order.list_items[0].options.expired_in,
      expired_in_unit: !props.order.list_items
        ? ""
        : props.order.list_items[0].options.expired_in_unit,
    },
  };
});

const handleSubmit = async () => {
  if (
    props.banks.filter((e) => e.type == bank.value)[0].type == "BANK_TRANSFERS"
  ) {
    useUpload.form.value.file = [];
    useUpload.form.value.type = "invoice";
    useUpload.form.value.file.push(ruleFile.value as File);
    await useUpload.upload(async (item: UploadDTO[]) => {
      useUploadSlip.uid.value = route.params.slug as string;
      useUploadSlip.payload.value.slip_image = item[0].filePath;
      useUploadSlip.payload.value.payment_method_uid = props.banks.filter(
        (e) => e.type == bank.value
      )[0].uid;
      useUploadSlip.uploadSlip(() => {
        emit("update");
        useDialog.isDialogActive.value = false;
      });
    });
  } else {
    useUploadSlip.uid.value = route.params.slug as string;
    useUploadSlip.payload.value.slip_image = null;
    useUploadSlip.payload.value.payment_method_uid = props.banks.filter(
      (e) => e.type == bank.value
    )[0].uid;
    useUploadSlip.uploadSlip(() => {
      emit("update");
      useDialog.isDialogActive.value = false;
    });
  }
};
</script>
