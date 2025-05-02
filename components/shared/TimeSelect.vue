<template>
  <div class="w-full">
    <shared-typography tag="p" variant="body-small" :label="label" />
    <el-time-select
      class="!w-full"
      v-bind="$attrs"
      start="00:00"
      step="00:01"
      end="24:00"
      :placeholder="$t('time')"
      size="large"
    />
  </div>
</template>

<script setup lang="ts">

interface Props {
  label: string
}

const props = withDefaults(defineProps<Props>(), {
  label: ''
})


</script>

<style scoped>

:deep(.el-select--large .el-select__wrapper) {
  border-radius: 10px;
  height: 48px;
}

</style>