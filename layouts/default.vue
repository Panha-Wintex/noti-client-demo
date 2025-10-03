<template>
  <SharedHeaderEmbed/>
  <el-container class="relative h-screen">
    <el-aside
      class="absolute bg-white h-full lg:static transition-all duration-500 z-50"
      :width="`${isOpen ? '272px' : '0px'}`"
    >
      <div class="flex justify-between items-center px-[31px] pt-4 pb-2">
        <!-- <SharedSms2fly class="bg-white text-black py-4 sticky top-0 z-50" /> -->
        <img
          :src="config?.logo.light"
          alt="dashboard"
          class="w-[130px] object-contain"
        />

        <div class="lg:hidden cursor-pointer" @click="handleSidebarToggle">
          <IconsCross />
        </div>
      </div>

      <el-menu>
        <template v-for="(item, index) in MENU_ROUTES" :key="index">
          <el-menu-item
            v-if="!item.sub"
            :index="index.toString()"
            @click="handleMenuClick(item.path!)"
          >
            <el-icon v-if="item.icon">
              <component class="text-gray-500" :is="item.icon" />
            </el-icon>
            {{ t(item.name) }}
          </el-menu-item>
          <el-sub-menu v-else :index="index.toString()" class="!transition-all">
            <template #title>
              <el-icon v-if="item.icon">
                <component class="text-gray-500" :is="item.icon" />
              </el-icon>
              {{ t(item.name) }}
            </template>
            <el-menu-item
              v-for="(subItem, subIndex) in item.sub"
              :key="subIndex"
              :index="`${index}-${subIndex}`"
              class="!pl-[49px]"
              @click="handleMenuClick(subItem.path)"
            >
              {{ t(subItem.name) }}
            </el-menu-item>
          </el-sub-menu>
        </template>
      </el-menu>
    </el-aside>
    <el-container>
      <div
        v-show="isOpen"
        @click="
          () => {
            isOpen = false;
          }
        "
        :class="`lg:hidden absolute top-0 bottom-0 left-0 right-0 bg-black/40 z-40 backdrop-blur-[5px]`"
      />

      <el-header>
        <LayoutHeader />
      </el-header>

      <el-main class="mt-10">
        <el-scrollbar>
          <div
            v-show="isLoading"
            class="flex flex-col justify-center items-center h-[600px] space-y-2"
          >
            <div>
              <LoaderRing
                class="text-primary-300 w-[40px] md:w-[80px] h-auto"
              />
            </div>
            <SharedTypography
              tag="h1"
              variant="headline-1"
              label="Loading..."
            />
          </div>

          <div v-show="!isLoading">
            <slot />
          </div>
        </el-scrollbar>
      </el-main>
    </el-container>
  </el-container>
</template>

<script lang="ts" setup>
import { useMutationObserver, useWindowSize } from "@vueuse/core";
import { onMounted, ref, watch, nextTick } from "vue";
import { BREAKPOINT } from "~/utils/constants/screen.constant";
import { getRouteNameFromPath } from "~/helpers/menu";
import { MENU_ROUTES } from "~/utils/constants/menu-route.constant";
import useUserComposable from "~/composables/user/use.user.composable";
import { useProfileMeComposable } from "~/composables/profile/use.profile.composable";

const router = useRouter();
const route = useRoute();
const pageStore = usePageStore();
const { config } = useWebConfigStore();
const sidebarStore = useSidebarStore();
const { title } = storeToRefs(pageStore);
const { isOpen } = storeToRefs(sidebarStore);
const { width } = useWindowSize();
const profileStore = useProfileStore();
const { userInfo } = storeToRefs(profileStore);
const { get: getUser, user } = useUserComposable();
const { t } = useI18n();
const localePath = useLocalePath();
const { isLoading } = useLoadingIndicator();
const webConfigStore = useWebConfigStore();
const { profileMe } = storeToRefs(webConfigStore);
const useProfileMe = useProfileMeComposable();

await getUser();

await useProfileMe.get(() => {
  profileMe.value = useProfileMe.profile.value;
});

if (user) {
  userInfo.value = user.value;
}

const rightSideContent = ref<HTMLElement | null>(null);
const hasChildren = ref<boolean>(false);

// Observe mutations in the rightSideContent
useMutationObserver(rightSideContent, () => updateWidth(), {
  childList: true,
  subtree: true,
});

// Function to update the width dynamically
const updateWidth = () => {
  nextTick(() => {
    if (rightSideContent.value) {
      hasChildren.value = rightSideContent.value.children.length > 0;
    }
  });
};

const handleSidebarToggle = () => {
  isOpen.value = !isOpen.value;
};

const handleMenuClick = (route: string) => router.push(localePath(route));

watch(
  width,
  () => {
    isOpen.value = width.value < BREAKPOINT.LG ? false : true;
  },
  { immediate: true }
);

watch(
  () => route.path,
  (newPath) => {
    title.value = getRouteNameFromPath(newPath) ?? "";
    //nextTick here ensures t() runs after the component and i18n are fully initialized.
    nextTick(() => {
      if (title.value) {
        useHead({
          title: t(getRouteNameFromPath(newPath) as string),
        });
      }
    });
  },
  { immediate: true }
);

// Ensure width is set correctly after mount
onMounted(() => {
  updateWidth();
});
</script>
