<template>
  <div class="w-full">
    <shared-typography tag="p" variant="body-small" :label="label" />
    <el-date-picker 
      v-bind="$attrs" 
      type="date" 
      :placeholder="$t('pick_a_day')"
      :size="'large'" 
      format="DD/MM/YY"
      value-format="YYYY-MM-DDTHH:mm:ss.sss"
      class="!w-full" />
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

:deep(.el-input--large .el-input__wrapper) {
  border-radius: 10px;
  height: 48px;
}

</style>