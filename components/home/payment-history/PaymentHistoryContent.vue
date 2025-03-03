<template>
  <div>
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
      <SharedTypography label="Payment History" weight="medium" tag="h1" variant="body-extra-medium" />
      <div class="flex md:justify-end">
        <SharedInput :prefixIcon="Search" v-model="search" class="!w-[280px]"/>
      </div>
    </div>
    <PaymentHistoryTable/>
  </div>
</template>

<script setup lang="ts">
import Search from '~/components/icons/Search.vue';
import PaymentHistoryTable from './PaymentHistoryTable.vue';
import usePaymentHistoryComposable from '~/composables/home/use.payment.history.composable';

const { search } = usePaymentHistoryComposable()

</script>
