<template>
  <div class="w-full">
    <shared-typography tag="p" variant="body-small" :label="label" />
    <el-input 
      v-bind="$attrs"
      class="rounded-md py-1" 
    />
  </div>
</template>

<script setup lang="ts">

interface Props {
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  label: ''
})

defineOptions({
  inheritAttrs: false
})

</script>
