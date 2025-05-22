<template>
  <div class="flex gap-2 items-center">
    <IconsSMS2Fly
      :class="`
      ${size === 'small' && 'w-[18px] h-[18px]'}
      ${size === 'medium' && 'w-[24px] h-[24px]'}
      ${size === 'large' && 'w-[30px] h-[30px]'}
      ${size === 'invoice' && 'w-[60px] h-[60px]'}

    `"
    />

    <shared-typography
      tag="h1"
      :variant="labelVariant"
      weight="semibold"
      :class="`${size === 'invoice' && '!text-[40px]'}`"
      :label="'SMS2FLY'"
    />
  </div>
</template>

<script setup lang="ts">
interface Props {
  size?: "small" | "medium" | "large" | "invoice";
}

const props = withDefaults(defineProps<Props>(), {
  size: "large",
});

const labelVariant = computed<
  | "headline-6"
  | "headline-4"
  | "headline-2"
  | "headline-1"
  | "body-extra-medium"
  | "body-medium"
  | "body-small"
  | "body-extra-small"
  | "mini"
>(() => {
  if (props.size === "medium") {
    return "body-medium";
  }

  if (props.size === "small") {
    return "body-small";
  }

  return "headline-6";
});
</script>

<style scoped></style>
