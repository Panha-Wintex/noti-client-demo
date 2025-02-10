<template>
  <label for="select">
    {{ label }}
  </label>
  <el-select id="select" v-bind="$attrs">
    <el-option 
      v-for="item in items" 
      :key="item.value" 
      :label="item.label" 
      :value="item.value" 
    />
  </el-select>
</template>

<script setup lang="ts">

interface Props {
  label?: string;
  items: { label: string, value: any }[]
}

const props = defineProps<Props>()

</script>

<style scoped>

::v-deep .el-select__wrapper {
  border-radius: 10px !important;
}
</style>