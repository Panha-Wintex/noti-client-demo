<template>
  <SharedPanel class="px-6 py-4">
    <div>
      <SharedTypography
        tag="h1"
        variant="body-extra-medium"
        weight="medium"
        :label="title"
        class="line-clamp-1"
      />
    </div>
    <hr class="mt-2 mb-4" />
    <slot />
  </SharedPanel>
</template>

<script setup lang="ts">
interface Props {
  title: string;
}

defineProps<Props>();
</script>
