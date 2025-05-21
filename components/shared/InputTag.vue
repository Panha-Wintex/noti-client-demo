<template>
  <div class="w-full">
    <shared-typography tag="p" variant="body-small" :label="label" />
    <el-input-tag v-bind="$attrs" :placeholder="`${$t('ip_whitelist')} v4/v6`" class="!rounded-lg !h-[46px]" />
  </div>
</template>

<script setup lang="ts">

interface Props {
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
})

</script>


<style scoped>

:deep(.el-input-tag__wrapper) {
  border-radius: 10px !important;
}

</style>