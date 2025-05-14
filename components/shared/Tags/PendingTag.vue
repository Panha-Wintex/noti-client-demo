<template>
  <div
    class="px-1 flex items-center space-x-1 border border-1 border-yellow-300 bg-yellow-100 rounded-lg dark:border-red-800 dark:bg-yellow-100"
  >
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 3V6L8 7M11 6C11 8.76142 8.76142 11 6 11C3.23858 11 1 8.76142 1 6C1 3.23858 3.23858 1 6 1C8.76142 1 11 3.23858 11 6Z"
        :stroke="'#DC6803'"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <shared-typography
      tag="span"
      variant="body-extra-small"
      weight="medium"
      class="text-red-400"
      :label="text"
    />
  </div>
</template>

<script setup lang="ts">

defineProps({
  text: {
    type: String,
    default: "",
  },
  size: {
    type: String as PropType<
      | "headline-6"
      | "headline-4"
      | "headline-2"
      | "headline-1"
      | "body-extra-medium"
      | "body-medium"
      | "body-small"
      | "body-extra-small"
      | "mini"
    >,
    default: "body-extra-small",
  },
});
</script>
