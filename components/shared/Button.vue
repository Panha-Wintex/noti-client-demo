<template>
  <ElButton
    v-bind="$attrs"
    type="primary"
    :class="[
      { '!bg-primary-400 !text-white': variants === 'default' },
      {
        '!bg-transparent !text-primary-400 !border-primary-400':
          variants === 'outline',
      },
      {
        '!bg-transparent !border-none !text-primary-400 hover:!bg-primary-400/10':
          variants === 'ghost',
      },
      'w-full !h-[46px] disabled:!bg-secondary-500 disabled:!border-secondary-500',
      { '!bg-red-600 !border-red-600 !text-white': variants === 'danger' },
    ]"
    :disabled="disabled"
  >
    <div class="flex gap-3 items-center justify-center">
      <IconsLoader v-show="loading" class="text-white" />
      <slot />
    </div>
  </ElButton>
</template>

<script setup lang="ts">
interface Props {
  variants?: "default" | "outline" | "ghost" | "danger";
  loading?: boolean;
  disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
  variants: "default",
  loading: false,
  disabled: false,
});
</script>
