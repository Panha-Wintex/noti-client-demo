<template>
  <div class="bg-primary h-[80px] flex justify-between items-center mt-5 rounded-xl text-white px-6">
    <div>
      <SharedTypography tag="h1" :label="title" variant="headline-1" weight="semibold" />
    </div>

    <div class="flex gap-6 items-center">
      <div>
        <img src="https://flagcdn.com/gb.svg" alt="English" class="w-[28px] h-[28px] object-cover rounded-full">
      </div>
      <div>
        <IconsShoppingCart class="text-white"/>
      </div>
      <div>
        <IconsSearch/>
      </div>
      <div>
        <IconsBellActive/>
      </div>
      <div class="hidden md:block">
        <img src="https://i.pinimg.com/736x/c2/10/30/c2103024d04895b3aa26a42c0284bb7d.jpg" alt="English" class="w-[48px] h-[48px] object-cover rounded-full">
      </div>
      <div>
        <LayoutProfileDropdown/>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const pageStore = usePageStore()
const { title } = storeToRefs(pageStore)
</script>