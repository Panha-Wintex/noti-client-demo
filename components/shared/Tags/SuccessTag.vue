<template>
  <div
    class="px-1 flex items-center space-x-1 bg-green-200 rounded-lg border border-1 border-green-100 dark:border-green-500 dark:bg-green-800"
  >
    <svg
      width="13"
      height="13"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.75 6L5.25 7.5L8.25 4.5M11 6C11 8.76142 8.76142 11 6 11C3.23858 11 1 8.76142 1 6C1 3.23858 3.23858 1 6 1C8.76142 1 11 3.23858 11 6Z"
        :stroke="'#067647'"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <shared-typography
      tag="span"
      :variant="size"
      weight="medium"
      class="text-green-500"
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
