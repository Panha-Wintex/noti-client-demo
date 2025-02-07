<template>
  <div class="bg-white py-4">
    <el-tabs
      v-model="activeTab"
      type="card"
      @tab-click="handleClick"
      stretch
    >
      <el-tab-pane
        v-for="tab in tabs"
        :key="tab.name"
        :label="tab.label"
        :name="tab.name"
      >
        <component :is="tab.content" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { TabsPaneContext } from 'element-plus';
import DashboardContent from '~/components/home/DashboardContent.vue';
import PaymentHistoryContent from '~/components/home/PaymentHistoryContent.vue';
import PackageDetailContent from '~/components/home/PackageDetailContent.vue';
import PreferencesContent from '~/components/home/PreferencesContent.vue';

type Tabs = "dashboard" | "payment-history" | "package-detail" | "preferences"

const activeTab = ref<Tabs>('dashboard')
const tabs = [
  { label: 'Dashboard', name: 'dashboard', content: DashboardContent },
  { label: 'Payment History', name: 'payment-history', content: PaymentHistoryContent },
  { label: 'Package Detail', name: 'package-detail', content: PackageDetailContent },
  { label: 'Preferences', name: 'preferences', content: PreferencesContent }
]

const {locale} = useI18n()
console.log(locale.value)

const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event)
}




</script>

<style scoped>
.active-tab {
  background-color: var(--el-color-primary-light-3);
  color: white;
}

::v-deep .el-tabs--card > .el-tabs__header .el-tabs__item.is-active {
  background-color: rgb(var(--primary-300));
  color: white;
}

::v-deep .el-tabs__item:hover{
  color: rgb(var(--primary-300));
}

::v-deep .el-tabs--card>.el-tabs__header .el-tabs__nav {
  border: 1px solid var(--el-border-color-light);
  border-bottom: none;
  border-radius: 4px !important;
  box-sizing: border-box;
}
</style>