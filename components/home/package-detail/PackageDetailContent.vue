<template>
  <div class="flex justify-between">
    <div>
      <shared-typography tag="h1" variant="body-extra-medium" weight="medium"
        class="text-secondary-800 dark:text-secondary-250" :label="'My Package Description'" />
      <shared-typography tag="p" variant="body-extra-small" class="text-secondary-800 dark:text-secondary-250"
        :label="'SME PACKAGE A : 31/12/2030'" />
    </div>
    <div>
      <ElButton class="!h-9">
        <div class="text-secondary-800 flex items-center gap-1">
          <IconsDocument />
          <shared-typography tag="p" weight="medium" variant="body-small" :label="'Detail'" />
        </div>
      </ElButton>
      <ElButton type="primary" class="!bg-primary !h-10">
        <div class="flex gap-1 items-center">
          <ShoppingCart class="w-5 h-5" />
          <shared-typography tag="p" weight="medium" variant="body-small" class="text-white"
            :label="'Upgrade Package'" />
        </div>
      </ElButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import ShoppingCart from '~/components/icons/ShoppingCart.vue';

</script>
