<template>
  <div class="rounded-lg w-full md:w-[552px]">
    <div class="bg-primary px-4 py-6 rounded-t-xl">
      <SharedTypography
        tag="p"
        variant="body-extra-medium"
        weight="medium"
        class="text-white"
        :label="$t('sms.example_message')"
      />
    </div>
    <div class="px-4 py-6 bg-white min-h-[410px] h-auto rounded-b-xl">
      <div class="space-y-2">
        <SharedSms2fly size="medium" />
        <div
          class="!border-none !bg-primary-300/10 inline-block p-3 ml-8 rounded-md"
        >
          <SharedTypography
            tag="p"
            variant="body-medium"
            weight="medium"
            :label="message || placeholder"
            class="text-primary/80 max-w-[250px] break-words"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  message: string;
  placeholder?: string;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: "Please input",
});
</script>
