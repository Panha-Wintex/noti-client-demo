<template>
  <component :is="tag" :class="[variant, `font-${weight}`]" class="break-words">
    {{ label }}
  </component>
</template>

<script setup lang="ts">
import type { PropType } from "vue";

defineProps({
  tag: {
    type: String as PropType<
      "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span"
    >,
    required: true,
  },
  variant: {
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
    required: true,
  },
  weight: {
    type: String as PropType<"normal" | "medium" | "semibold" | "bold">,
    default: "normal",
  },
  label: {
    type: String,
    required: true,
  },
});
</script>

<style scoped>
.headline-6 {
  font-family: "IBM Plex Sans Thai", sans-serif;
  font-size: 24px;
  vertical-align: middle;
}

.headline-4 {
  font-family: "IBM Plex Sans Thai", sans-serif;
  font-size: 30px;
  vertical-align: middle;
}

.headline-2 {
  font-family: "IBM Plex Sans Thai", sans-serif;
  font-size: 48px;
  vertical-align: middle;
}
.headline-1 {
  font-family: "IBM Plex Sans Thai", sans-serif;
  font-size: 20px;
  vertical-align: middle;
}

.body-extra-medium {
  font-family: "IBM Plex Sans Thai", sans-serif;
  font-size: 18px;
  vertical-align: middle;
}

.body-medium {
  font-family: "IBM Plex Sans Thai", sans-serif;
  font-size: 16px;
  vertical-align: middle;
}

.body-small {
  font-family: "IBM Plex Sans Thai", sans-serif;
  font-size: 14px;
  vertical-align: middle;
}

.body-extra-small {
  font-family: "IBM Plex Sans Thai", sans-serif;
  font-size: 12px;
  vertical-align: middle;
}

.mini {
  font-family: "IBM Plex Sans Thai", sans-serif;
  font-size: 10px;
  vertical-align: middle;
}
</style>
