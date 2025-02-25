<template>
  <el-container class="!h-screen">
    <el-aside width="272px">
      <SharedSms2fly class="bg-white text-black pl-[31px] py-4 sticky top-0 z-50"/>
      <el-scrollbar class="bg-white">
        <el-menu>
          <template v-for="(item, index) in MENU_ROUTES" :key="index">
              <el-menu-item 
                v-if="!item.sub" 
                :index="index.toString()"
                @click="handleMenuClick(item.path!)"
              >
              <el-icon v-if="item.icon"><component class="text-gray-500" :is="item.icon" /></el-icon>
              {{ item.name }}
            </el-menu-item>
            <el-sub-menu v-else :index="index.toString()" class="!transition-all">
              <template #title>
                <el-icon v-if="item.icon"><component :is="item.icon" /></el-icon>
                {{ item.name }}
              </template>
              <el-menu-item 
                v-for="(subItem, subIndex) in item.sub" 
                :key="subIndex" 
                :index="`${index}-${subIndex}`"
                class="!pl-[49px]"
                @click="handleMenuClick(subItem.path)"
                >
                {{ subItem.name }}
              </el-menu-item>
            </el-sub-menu>

          </template>
        </el-menu>
      </el-scrollbar>
    </el-aside>

    <el-container>
      <el-header>
        <LayoutHeader/>
      </el-header>

      <el-main class="mt-10 ">
        <el-scrollbar>
          <div class="bg-white rounded-xl border border-1 outline-gray-400 p-6">
            <slot />
          </div>
        </el-scrollbar>
      </el-main>
    </el-container>
  </el-container>
</template>

<script lang="ts" setup>
import { findMenuTitleByRoutePath } from '~/helpers/menu';
import { MENU_ROUTES } from '~/utils/constants/menu-route';

const pageStore = usePageStore();
const { title } = storeToRefs(pageStore)
const router = useRouter()
const route = useRoute();

const handleMenuClick = (route: string) => router.push(route)

watch(() => route.path, (newPath) => {
  title.value = findMenuTitleByRoutePath(newPath); 
}, {immediate: true});
</script>
