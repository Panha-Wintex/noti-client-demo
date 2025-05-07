<template>
  <div class="cursor-pointer" @click="onClick">
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { ElNotification } from "element-plus";

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    required: true,
  },
});

const onClick = () => {
  ElNotification.success({
    title: props.title,
  });
  navigator.clipboard.writeText(props.value);
};
</script>
