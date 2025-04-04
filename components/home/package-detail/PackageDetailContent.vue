<template>
  <div>
    <div class="flex flex-col gap-3 md:flex-row md:gap-0 justify-between">
      <div>
        <shared-typography tag="h1" variant="body-extra-medium" weight="medium" :label="'My Package Description'" />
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
        <ElButton type="primary" class="!bg-primary-300 !h-10">
          <div class="flex gap-1 items-center">
            <ShoppingCart class="w-5 h-5" />
            <shared-typography tag="p" weight="medium" variant="body-small" class="text-white"
              :label="'Upgrade Package'" />
          </div>
        </ElButton>
      </div>
    </div>
    <hr />

    <div>
      <SharedCurrentPlan/>
    </div>

    <div>
      details
      <div class="grid grid-cols-2 border border-secondary-200 rounded-lg">
        <div class="bg-secondary-150 text-center py-4 border-r">
          Plan
        </div>
        <div class="text-center py-4">
          Start
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ShoppingCart from '~/components/icons/ShoppingCart.vue';

</script>
