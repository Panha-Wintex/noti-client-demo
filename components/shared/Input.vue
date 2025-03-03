<template>
  <div class="w-full">
    <shared-typography tag="p" variant="body-small" :label="label" />
    <el-input
      v-bind="$attrs"
      class="!rounded-lg !h-[46px]" 
    />
  </div>
</template>

<script setup lang="ts">

interface Props {
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
})

const select = defineModel('select', {required: false, type: String})

</script>


<style scoped>

:deep(.el-input__icon) {
  width: 1.25em !important;
}

:deep(.el-input__wrapper) {
  border-radius: 10px !important;
}

</style>