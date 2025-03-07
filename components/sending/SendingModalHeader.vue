<template>
  <div class="flex items-center gap-4">
    <div :class="`${isEdit ? 'bg-pending/10' : 'bg-success/10'} w-[40px] h-[40px] flex justify-center items-center rounded-full`">
      <IconsTemplate :class="` ${ isEdit ? 'text-pending' : 'text-success' }`"/>
    </div>
    <SharedTypography tag="h1" variant="headline-1" weight="medium" label="Add New Sender"/>
  </div>
</template>

<script setup lang="ts">

const { isEdit } = storeToRefs(useModalStore())

</script>

<style scoped>

</style>