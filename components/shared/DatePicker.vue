<template>
  <div class="w-full">
    <shared-typography v-if="label" tag="p" variant="body-small" :label="label" />
    <el-date-picker
      v-bind="$attrs"
      type="date"
      :placeholder="placeholder"
      :size="'large'"
      format="DD/MM/YY"
      value-format="YYYY-MM-DDTHH:mm:ss.sss"
      class="!w-full"
    />
  </div>
</template>

<script setup lang="ts">

defineProps({
  label: {
    type: String,
    default: "",
  },
  placeholder: {
    type: String,
    default: "",
  },
})
</script>

<style scoped>
:deep(.el-input--large .el-input__wrapper) {
  border-radius: 10px;
  height: 48px;
}
</style>
