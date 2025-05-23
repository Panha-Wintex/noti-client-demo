<template>
  <shared-panel>
    <div class="bg-white py-4">
      <el-tabs v-model="activeTab" type="card" @tab-click="handleClick" stretch>
        <el-tab-pane
          v-for="tab in tabs"
          :key="tab.name"
          :label="tab.label"
          :name="tab.name"
          class="pt-2"
        />
        <slot/>
      </el-tabs>
    </div>
  </shared-panel>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import type { TabsPaneContext } from "element-plus";

type Tabs = "dashboard" | "payment-history" | "package-detail" | "preferences";

interface Props {
  tab: Tabs
}

const props = defineProps<Props>()
const router = useRouter();
const route = useRoute();
const { t } = useI18n();
const localPath = useLocalePath()
const activeTab = ref<string>(props.tab || "");

const tabs = [
  { 
    label: t("menu.dashboard"), 
    name: "dashboard"
  },
  {
    label: t("home.payment_history"),
    name: "payment-history"
  },
  {
    label: t("home.package_detail"),
    name: "package-detail"
  },
];

const handleClick = (tab: TabsPaneContext, event: Event) => {
  router.push(localPath(`/home/${tab?.paneName}`));
};

</script>

<style scoped>
.active-tab {
  background-color: var(--el-color-primary-light-3);
  color: white;
}

:deep(.el-tabs--card > .el-tabs__header .el-tabs__item.is-active) {
  background-color: rgb(var(--primary-400));
  color: white;
}

:deep(.el-tabs__item:hover) {
  color: rgb(var(--primary-400));
}

:deep(.el-tabs--card > .el-tabs__header .el-tabs__nav) {
  border: 1px solid var(--el-border-color-light);
  border-bottom: none;
  border-radius: 4px !important;
  box-sizing: border-box;
}
</style>
