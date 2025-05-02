<template>
  <div class="bg-primary h-[80px] flex justify-between items-center mt-5 rounded-xl text-white px-6">
    <div class="flex items-center gap-2">
      <div class="cursor-pointer" @click="handleSidebarToggle">
        <Transition :duration="2000">
          <div>
            <IconsBurgerCenterLeft key="1" v-if="isOpen" />
            <IconsBurger key="2" v-else />
          </div>
        </Transition>
      </div>
      <SharedTypography tag="h1" :label="title" variant="headline-1" weight="semibold" />
    </div>

    <div class="flex gap-4 md:gap-6 items-center">
      <div>
        <img src="https://flagcdn.com/gb.svg" alt="English" class="w-[28px] h-[28px] object-cover rounded-full">
      </div>
      <div class="hidden md:block">
        <IconsShoppingCart class="text-white"/>
      </div>
      <div class="hidden md:block">
        <IconsSearch/>
      </div>
      <div>
        <IconsBellActive/>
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
const sidebarStore = useSidebarStore()
const { isOpen } = storeToRefs(sidebarStore)


const handleSidebarToggle = () => {
  isOpen.value = !isOpen.value
}
</script>
