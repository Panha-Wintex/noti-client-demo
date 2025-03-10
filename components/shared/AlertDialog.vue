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
    class="!w-full !rounded-none !mt-0 !mb-0 md:!mt-[5vh] md:!h-auto md:!w-[440px] md:!rounded-xl !px-6 !pt-6 overflow-y-auto"
  >
    <template #header>
      <div class="flex items-center gap-4">
        <div 
          :class="`w-[40px] h-[40px] flex justify-center items-center rounded-full
            ${ variants === 'success' && 'bg-success/10' }
            ${ variants === 'warning' && 'bg-pending/10' }
            ${ variants === 'error' && 'bg-error/10' }
          `">
          <component 
            :is="header.icon" 
            :class="`
              ${ variants === 'success' && 'text-success' }
              ${ variants === 'warning' && 'text-pending' }
              ${ variants === 'error' && 'text-error' }
            `"
          />
        </div>
        <SharedTypography v-show="header.title" tag="h1" variant="headline-1" weight="medium" :label="header?.title || ''"/>
      </div>
    </template>
    <template #default>
      <div>
        <SharedTypography v-show="header.title" tag="p" variant="body-small" :label="description"/>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>

const alertDialogStore = useAlertDialogStore()
const { 
  isModalOpen,
  header,
  description,
  variants
} = storeToRefs(alertDialogStore)

const handleModalClose = () => {

}

const handleModalCloseAutoFocus = () => {

}

const handleModalClosed = () => {
  alertDialogStore.onClosed()
}

const handleModalOpen = () => {

}

const handleModalOpenAutoFocus = () => {

}

const handleModalOpened = () => {

}

</script>