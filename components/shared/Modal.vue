<template>
  <el-dialog
    v-model="isModalOpen"
    :before-close="
      (doneFn: any) => {
        console.log('before-close'), doneFn()
      }
    "
    @open="handleModalOpen"
    @open-auto-focus="handleModalOpenAutoFocus"
    @opened="handleModalOpened"
    @close="handleModalClose"
    @close-auto-focus="handleModalCloseAutoFocus"
    @closed="handleModalClosed"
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

const modalStore = useModalStore()
const { 
  isModalOpen,
  header,
  body,
  footer,
  isEdit,
} = storeToRefs(modalStore)

const handleModalClose = () => {

}

const handleModalCloseAutoFocus = () => {

}

const handleModalClosed = () => {
  modalStore.onClosed()
}

const handleModalOpen = () => {

}

const handleModalOpenAutoFocus = () => {

}

const handleModalOpened = () => {

}

</script>