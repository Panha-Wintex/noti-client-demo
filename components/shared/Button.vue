<template>
  <ElButton 
    v-bind="$attrs" 
    type="primary" 
    :class="`
      w-full !h-[46px]
      ${ variants === 'default' && '!bg-primary-300 !text-white' }
      ${ variants === 'outline' && '!bg-transparent !text-primary-300 !border-primary-300' }
      ${ variants === 'ghost' && '!bg-transparent !border-none !text-primary-300 hover:!bg-primary-300/10' }
    `"
  >
    <div class="flex gap-3 items-center justify-center">
      <IconsLoader v-show="loading" class="text-white"/>
      <slot/>
    </div>
  </ElButton>
</template>

<script setup lang="ts">

interface Props {
  variants?: 'default' | 'outline' | 'ghost'
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variants: 'default',
  loading: false
})


</script>
