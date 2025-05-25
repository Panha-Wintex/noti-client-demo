<template>
  <el-dialog
    v-model="isDialogOpen"
    @open="handleDialogOpen"
    @open-auto-focus="handleDialogOpenAutoFocus"
    @opened="handleDialogOpened"
    @close="handleDialogClose"
    @close-auto-focus="handleDialogCloseAutoFocus"
    @closed="handleDialogClosed"
    :class="`h-full !rounded-none !mt-0 !mb-0 md:!mt-[5vh] md:!h-auto md:!rounded-xl !px-6 !pt-6 overflow-y-auto`"
    :style="{ width: windowSize <= BREAKPOINT.MD ? '100%' : width }"
    lazy
  >
    <template #header>
      <div class="flex items-center gap-4">
        <div
          :class="`w-[40px] h-[40px] flex justify-center items-center rounded-full`"
          :style="{
            backgroundColor: `rgba(var(--${header.color}), 0.1)`,
            color: `rgba(var(--${header.color})`,
          }"
        >
          <component :is="header.icon" />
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
      <div
        v-if="loading"
        class="flex flex-col justify-center items-center space-y-2"
        :style="{ height }"
      >
        <div>
          <LoaderRing class="text-primary-300 w-[40px] md:w-[80px] h-auto" />
        </div>
        <SharedTypography tag="h1" variant="headline-1" label="Loading..." />
      </div>
      <component v-else :is="body" v-bind="componentProps" />
    </template>
    <template #footer>
      <component :is="footer" />
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { useWindowSize } from "@vueuse/core";
import { BREAKPOINT } from "~/utils/constants/screen.constant";
import LoaderRing from "~/components/loader/Ring.vue";

const DialogStore = useDialogStore();
const { width: windowSize } = useWindowSize();
const {
  isDialogOpen,
  header,
  body,
  footer,
  width,
  height,
  loading,
  componentProps,
} = storeToRefs(DialogStore);

const handleDialogClose = async () => await DialogStore.onClose();

const handleDialogCloseAutoFocus = async () =>
  await DialogStore.onCloseAutoFocus();

const handleDialogClosed = async () => await DialogStore.onClosed();

const handleDialogOpen = async () => await DialogStore.onOpen();

const handleDialogOpenAutoFocus = async () =>
  await DialogStore.onOpenAutoFocus();

const handleDialogOpened = async () => await DialogStore.onOpened();
</script>
