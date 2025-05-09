<template>
  <div class="bg-white h-screen pt-[50px]">
    <OrderDetailContent :print="true"/>
  </div>
</template>

<script setup lang="ts">

definePageMeta({
  layout: "none",
});

const { vueApp } = useNuxtApp()
vueApp.$nuxt._loadingIndicator?.finish()

onMounted(async() => {
  useHead({ title: 'Order Information' })
  //wait for image to be fully loaded before printing
  setTimeout(()=> { window.print() }, 500)
});

</script>
