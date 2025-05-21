<template>
  <div>
          <div class="flex justify-between">
            <SharedTypography tag="p" variant="body-small" :label="$t('sending.message')" />
            <SharedTypography
              tag="p"
              variant="body-small"
              :label="`${props.messageCount.remaining}/${props.messageCount.maximumLength}`"
            />
          </div>
          <ElFormItem prop="message">
            <ElInput
              type="textarea"
              :rows="5"
              v-bind="$attrs"
              :placeholder="props.placeholder"
            />
          </ElFormItem>
        </div>
</template>


<script setup lang="ts">

const props = defineProps({
  messageCount: {
    type: Object,
    required: true,
    default: () => ({
      remaining: 0,
      maximumLength: 0
    })
  },
  placeholder: {
    type: String,
    default: 'Enter a message...'
  }
});

defineOptions({
  inheritAttrs: false,
});
</script>
