<template>
  <SharedPanel class="h-[114px] bg-secondary-100 flex items-center justify-between p-4 rounded-lg">
    <div>
      <component :is="icon"/>
    </div>
    <div class="text-end">
      <div>
        <SharedTypography :label="label" tag="p" variant="body-small" class="text-gray-500"/>
      </div>
      <div>
        <SharedTypography :label="String(value)" tag="h4" weight="semibold" variant="headline-4"/>
      </div>
    </div>
  </SharedPanel>
</template>

<script setup lang="ts">

interface Props {
  icon: Component |  null;
  label: string;
  value: any;
}

const props = defineProps<Props>()

</script>