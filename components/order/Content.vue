<template>
  <div>
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
    <SharedTypography label="Order List" weight="medium" tag="h1" variant="body-extra-medium" />
    <div class="flex md:justify-end">
      <SharedInput :prefixIcon="Search" v-model="query.q" class="!w-[280px]"/>
    </div>
  </div>
  <OrderTable/>
  </div>
</template>

<script setup lang="ts">
import Search from '~/components/icons/Search.vue';
import useOrderComposable from '~/composables/order/use.order.composable';

const {query} = useOrderComposable()
</script>

<style scoped>

</style>