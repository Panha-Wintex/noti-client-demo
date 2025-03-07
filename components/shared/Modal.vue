<template>
  <el-dialog
    v-model="isModalOpen"
    modal-class="overide-animation"
    :before-close="
      (doneFn: any) => {
        console.log('before-close'), doneFn()
      }
    "
    @open="console.log('open')"
    @open-auto-focus="console.log('open-auto-focus')"
    @opened="console.log('opened')"
    @close="console.log('close')"
    @close-auto-focus="console.log('close-auto-focus')"
    @closed="handleModalClosed"
    class="!w-full h-full !rounded-none !mt-0 !mb-0 md:!mt-[5vh] md:!h-auto md:!w-[440px] md:!rounded-xl !px-6 !pt-6 overflow-y-auto"
  >
    <template #header>
      <component :is="header" />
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
  isEdit
} = storeToRefs(modalStore)

const handleModalClosed = () => {
  isEdit.value = false
  header.value = null
  body.value = null
  footer.value = null
}
</script>