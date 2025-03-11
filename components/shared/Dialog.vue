<template>
  <el-dialog
    v-model="isDialogOpen"
    :before-close="
      (doneFn: any) => {
        console.log('before-close'), doneFn()
      }
    "
    @open="handleDialogOpen"
    @open-auto-focus="handleDialogOpenAutoFocus"
    @opened="handleDialogOpened"
    @close="handleDialogClose"
    @close-auto-focus="handleDialogCloseAutoFocus"
    @closed="handleDialogClosed"
    class="!w-full h-full !rounded-none !mt-0 !mb-0 md:!mt-[5vh] md:!h-auto md:!w-[440px] md:!rounded-xl !px-6 !pt-6 overflow-y-auto"
  >
    <template #header>
      <div class="flex items-center gap-4">
        <div :class="`bg-${header.color}/10 w-[40px] h-[40px] flex justify-center items-center rounded-full`">
          <component :is="header.icon" :class="` ${ isEdit ? 'text-pending' : 'text-success' }`"/>
        </div>
        <SharedTypography v-show="header.title" tag="h1" variant="headline-1" weight="medium" :label="header?.title || ''"/>
      </div>
    </template>
    <template #default>
      <component :is="body" />
    </template>
    <template #footer>
      <component :is="footer"/>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>

const DialogStore = useDialogStore()
const { 
  isDialogOpen,
  header,
  body,
  footer,
  isEdit,
} = storeToRefs(DialogStore)

const handleDialogClose = async() => await DialogStore.onClose()

const handleDialogCloseAutoFocus = async() => await DialogStore.onCloseAutoFocus()

const handleDialogClosed = async() => await DialogStore.onClosed()

const handleDialogOpen = async() => await DialogStore.onOpen()

const handleDialogOpenAutoFocus = async() => await DialogStore.onOpenAutoFocus()

const handleDialogOpened = async() => await DialogStore.onOpened()

</script>