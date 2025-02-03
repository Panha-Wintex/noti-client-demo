<template>
  <el-select v-bind="$attrs">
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
  items: { label: string, value: any }[]
}

const props = defineProps<Props>()

defineOptions({
  inheritAttrs: false
})

</script>