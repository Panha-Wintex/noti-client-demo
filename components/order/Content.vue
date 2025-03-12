<template>
  <div>
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
    <SharedTypography label="Order List" weight="medium" tag="h1" variant="body-extra-medium" />
    <div class="flex md:justify-end">
      <SharedInput :prefixIcon="Search" v-model="search" class="!w-[280px]"/>
    </div>
  </div>
  <OrderTable/>
  </div>
</template>

<script setup lang="ts">
import Search from '~/components/icons/Search.vue';

const search = ref()
</script>

<style scoped>

</style>