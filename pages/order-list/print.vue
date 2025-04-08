<template>
  <div class="bg-white h-screen pt-[50px]">
    <OrderDetailDialogContent :print="true"/>
  </div>
</template>

<script setup lang="ts">

definePageMeta({
  layout: "none",
});

onMounted(async() => {
  useHead({ title: 'Order Detail' })
  //wait for image to be fully loaded before printing
  setTimeout(()=> { window.print() }, 500)
});

</script>
