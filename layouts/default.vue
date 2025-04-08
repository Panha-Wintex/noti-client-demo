<template>
  <el-container class="relative h-screen">
    <el-aside class="absolute bg-white h-full lg:static transition-all duration-500 z-50 "
      :width="`${isOpen ? '272px' : '0px'}`">
      <div class="flex justify-between items-center px-[31px]">
        <SharedSms2fly class="bg-white text-black  py-4 sticky top-0 z-50" />
        <div class="lg:hidden" @click="handleSidebarToggle">
          <IconsCross />
        </div>
      </div>

      <el-menu>
        <template v-for="(item, index) in MENU_ROUTES" :key="index">
          <el-menu-item v-if="!item.sub" :index="index.toString()" @click="handleMenuClick(item.path!)">
            <el-icon v-if="item.icon">
              <component class="text-gray-500" :is="item.icon" />
            </el-icon>
            {{ item.name }}
          </el-menu-item>
          <el-sub-menu v-else :index="index.toString()" class="!transition-all">
            <template #title>
              <el-icon v-if="item.icon">
                <component class="text-gray-500" :is="item.icon" />
              </el-icon>
              {{ item.name }}
            </template>
            <el-menu-item v-for="(subItem, subIndex) in item.sub" :key="subIndex" :index="`${index}-${subIndex}`"
              class="!pl-[49px]" @click="handleMenuClick(subItem.path)">
              {{ subItem.name }}
            </el-menu-item>
          </el-sub-menu>

        </template>
      </el-menu>
    </el-aside>
    <el-container>

      <div v-show="isOpen" @click="() => { isOpen = false }"
        :class="`lg:hidden absolute top-0 bottom-0 left-0 right-0 bg-black/40 z-40 `" />

      <el-header>
        <LayoutHeader />
      </el-header>

      <el-main class="mt-10 ">
        <el-scrollbar>
          <div class="space-y-4">
            <div class="flex flex-col md:flex-row">
              <div class="w-full bg-white rounded-xl border border-1 outline-gray-400 p-6">
                <slot />
              </div>
              <div id="right-side-content" ref="rightSideContent"
                :class="` ${hasChildren ? 'w-full pt-4 md:w-[500px] md:pt-0 md:pl-4' : 'w-0'} `" />
            </div>
            <div id="bottom-side-content" />
          </div>
        </el-scrollbar>
      </el-main>
    </el-container>

  </el-container>
</template>

<script lang="ts" setup>
import { useMutationObserver, useWindowSize } from '@vueuse/core';
import { findMenuTitleByRoutePath } from '~/helpers/menu';
import { MENU_ROUTES } from '~/utils/constants/menu-route.constant';
import { onMounted, ref, watch, nextTick } from 'vue';
import { BREAKPOINT } from '~/utils/constants/screen';
import { getConfigService } from '~/services/default/get.config.service';

const router = useRouter();
const route = useRoute();
const pageStore = usePageStore();
const sidebarStore = useSidebarStore()
const { title } = storeToRefs(pageStore);
const { isOpen } = storeToRefs(sidebarStore)
const { width } = useWindowSize()
const { data } = await getConfigService()
const configStore = useConfigStore()

if (data) {
  Object.assign(configStore.config, data)
}

const rightSideContent = ref<HTMLElement | null>(null);
const hasChildren = ref<boolean>(false);

// Observe mutations in the rightSideContent
useMutationObserver(
  rightSideContent,
  () => updateWidth(),
  { childList: true, subtree: true }
);

// Function to update the width dynamically
const updateWidth = () => {
  nextTick(() => {
    if (rightSideContent.value) {
      hasChildren.value = rightSideContent.value.children.length > 0;
      // rightSideContent.value.style.width = hasChildren ? '352px' : '0px';
    }
  });
};

const handleSidebarToggle = () => {
  isOpen.value = !isOpen.value
}

const handleMenuClick = (route: string) => router.push(route);

watch(width, () => {
  isOpen.value = width.value < BREAKPOINT.MD ? false : true
}, { immediate: true })

watch(
  () => route.path,
  (newPath) => {
    title.value = findMenuTitleByRoutePath(newPath);
  },
  { immediate: true }
);

// Ensure width is set correctly after mount
onMounted(() => {
  updateWidth();
});
</script>
