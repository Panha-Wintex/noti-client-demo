<template>
  <div class="bg-white h-screen pt-[50px]">
    <OrderDetailContent :print="true" ref="invoiceDetailRef" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: "none",
});

const { vueApp } = useNuxtApp();
vueApp.$nuxt._loadingIndicator?.finish();
useHead({ title: "Order Information" });
</script>
