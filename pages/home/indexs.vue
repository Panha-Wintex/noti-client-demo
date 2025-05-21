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
        <component :is="activeComponent" />
      </el-tabs>
    </div>
  </shared-panel>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import type { TabsPaneContext } from "element-plus";

type Tabs = "dashboard" | "payment-history" | "package-detail" | "preferences";

const router = useRouter();
const route = useRoute();
const { t } = useI18n();
const activeTab = ref<Tabs>((route.query.tab as Tabs) || "dashboard");

const DashboardContent = defineAsyncComponent(() => import("~/components/home/dashboard/DashboardContent.vue"));
const PaymentHistoryContent = defineAsyncComponent(() => import("~/components/home/payment-history/PaymentHistoryContent.vue"));
const PackageDetailContent = defineAsyncComponent(() => import("~/components/home/package-detail/PackageDetailContent.vue"))

const tabs = [
  { 
    label: t("menu.dashboard"), 
    name: "dashboard", 
    content:  DashboardContent
  },
  {
    label: t("home.payment_history"),
    name: "payment-history",
    content: PaymentHistoryContent
  },
  {
    label: t("home.package_detail"),
    name: "package-detail",
    content: PackageDetailContent
  },
];

//to make sure the component is only rendered when its tab is active
const activeComponent = computed(() => {
  return tabs.find(tab => tab.name === activeTab.value)?.content
})

const handleClick = (tab: TabsPaneContext, event: Event) => {
  router.push({ query: { ...route.query, tab: tab.paneName } });
};

watch(
  () => route.query.tab,
  (newTab) => {
    if (newTab) {
      activeTab.value = newTab as Tabs;
    }
  }
);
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
