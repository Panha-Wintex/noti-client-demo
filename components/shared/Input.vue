<template>
  <div class="w-full">
    <shared-typography tag="p" variant="body-small" :label="label" />
    <el-input
      :disabled="disable"
      v-bind="$attrs"
      class="!rounded-lg !h-[46px]"
    />
  </div>
</template>

<script setup lang="ts">
interface Props {
  label?: string;
  disable?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  label: "",
  disable: false,
});
</script>

<style scoped>
:deep(.el-input__icon) {
  width: 1.25em !important;
}

:deep(.el-input__wrapper) {
  border-radius: 10px !important;
}
</style>
