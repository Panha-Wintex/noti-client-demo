<template>
  <el-dialog
    v-model="isAlertDialogOpen"
    :before-close="(doneFn: any) => {doneFn()}"
    @open="handleDialogOpen"
    @open-auto-focus="handleDialogOpenAutoFocus"
    @opened="handleDialogOpened"
    @close="handleDialogClose"
    @close-auto-focus="handleDialogCloseAutoFocus"
    @closed="handleDialogClosed"
    class="md:!w-[440px] !rounded-md !p-6"
  >
    <template #header>
      <div class="flex flex-col text-center items-center justify-center gap-4">
        <div
          :class="`w-[48px] h-[48px] flex justify-center items-center rounded-full
            ${variants === 'success-view' && 'bg-success/10'}
            ${variants === 'unsaved-changes' && 'bg-warning/10'}
            ${variants === 'delete' && 'bg-error/10'}
            ${variants === 'no-cancel' && 'bg-warning/10'}
          `"
        >
          <component
            :is="header.icon"
            :class="`
              w-[28px] h-[28px]
              ${variants === 'success-view' && 'text-success'}
              ${variants === 'unsaved-changes' && 'text-warning'}
              ${variants === 'delete' && 'text-error'}
              ${variants === 'no-cancel' && 'text-warning'}
            `"
          />
        </div>
        <SharedTypography
          v-show="header.title"
          tag="h1"
          variant="headline-1"
          weight="medium"
          :label="header?.title || ''"
        />
      </div>
    </template>
    <template #default>
      <div class="text-center -mt-2">
        <SharedTypography
          v-show="header.title"
          tag="p"
          variant="body-small"
          :label="description || ''"
        />
      </div>
      <div class="flex justify-center mt-5">
        <ElButton v-if="variants !== 'no-cancel'" @click="handleCancelClick" class="w-full !h-[44px]">
          <SharedTypography
            tag="p"
            variant="body-small"
            class="text-black"
            :label="$t('colse')"
          />
        </ElButton>
        <ElButton
          type="primary"
          @click="handleConfirmClick"
          :disabled="loading"
          :class="`w-full !h-[44px] ${
            variants === 'delete' ? '!bg-error !border-none' : '!bg-primary-400'
          }`"
        >
          <SharedTypography
            v-show="!loading"
            tag="p"
            variant="body-small"
            type="primary"
            :label="confirmButtonText as string"
          />
          <IconsLoader v-show="loading" class="text-white" />
        </ElButton>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

const alertDialogStore = useAlertDialogStore();
const {
  isAlertDialogOpen,
  header,
  description,
  variants,
  onConfirm,
  confirmBtnLabel,
  cancelBtnLabel,
} = storeToRefs(alertDialogStore);
const loading = ref<boolean>(false);

const confirmButtonText = computed(() => {
  if (confirmBtnLabel.value) {
    return confirmBtnLabel.value;
  }

  if (variants.value === "success-view") return "View";
  if (variants.value === "unsaved-changes") return "Save Changes";
  if (variants.value === "delete") return "Delete";
});

const handleDialogClose = () => {};

const handleDialogCloseAutoFocus = () => {};

const handleDialogClosed = () => {
  alertDialogStore.onClosed();
};

const handleDialogOpen = () => {};

const handleDialogOpenAutoFocus = () => {};

const handleDialogOpened = () => {};

const handleConfirmClick = useDebounceFn(async () => {
  loading.value = true;
  await onConfirm.value();
  loading.value = false;
  isAlertDialogOpen.value = false;
}, DEFAULT_DEBOUNCE_MS);

const handleCancelClick = async () => {
  await alertDialogStore.onClosed();
  isAlertDialogOpen.value = false;
};
</script>
