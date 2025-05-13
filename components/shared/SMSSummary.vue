<template>
  <div
    class="grid grid-cols-4 items-center bg-secondary-150 rounded-lg py-8 px-4 gap-x-1 gap-y-4"
  >
    <SharedTypography
      tag="p"
      variant="body-small"
      :label="$t('sms.characters')"
    />
    <SharedInput readonly :value="props.characters" />

    <SharedTypography
      tag="p"
      variant="body-small"
      class="text-end pr-10"
      :label="$t('sms.total')"
    />
    <SharedInput readonly :value="props.total" />

    <SharedTypography
      tag="p"
      variant="body-small"
      :label="$t('sms.total_number_of_recipients')"
    />
    <SharedInput readonly :value="props.recipients" class="col-span-3" />

    <SharedTypography
      tag="p"
      variant="body-small"
      :label="$t('home.credit_use')"
    />
    <SharedInput readonly :value="props.creditUse" class="col-span-3" />
  </div>
</template>

<script setup lang="ts">
interface Props {
  characters: number;
  total: number;
  recipients: number;
}

const props = defineProps<Props>();

const creditUse = computed(() => {
  return props.recipients * props.total;
});
</script>

<style scoped></style>
