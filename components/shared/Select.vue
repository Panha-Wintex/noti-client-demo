<template>
  <div class="w-full">
    <shared-typography
      v-if="label"
      tag="p"
      variant="body-small"
      :label="label"
      class="text-left"
    />
    <el-select id="select" v-bind="$attrs">
      <el-option
        v-for="item in items"
        :key="item.value"
        :label="$t(item.label)"
        :value="item.value"
      />
    </el-select>
  </div>
</template>

<script setup lang="ts">
interface Props {
  label?: string;
  items: { label: string; value: any }[];
}

const props = defineProps<Props>();

defineOptions({
  inheritAttrs: false,
});
</script>

<style scoped>
:deep(.el-select__wrapper) {
  border-radius: 10px !important;
  height: 46px !important;
}
</style>
