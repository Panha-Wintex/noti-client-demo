<template>
  <el-table :data="campaigns.items" header-cell-class-name="table-header"
    :class="`w-100 ${campaigns.items.length > 0 && '!max-h-[762px] !overflow-auto'}`">
    <el-table-column width="160">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('report.campaign_name')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.campaign_name" />
      </template>
    </el-table-column>
    <el-table-column label="Name" width="230">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap" :label="$t('menu.contacts')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.contact" />
      </template>
    </el-table-column>
    <el-table-column min-width="130">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 text-nowrap" :label="$t('report.upload_type')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.upload_type" />
      </template>
    </el-table-column>
    <el-table-column min-width="130">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800" :label="$t('status')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.status" />
      </template>
    </el-table-column>

    <el-table-column min-width="120px">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('report.success_rate')" />
      </template>
      <template #default="scope">
          <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
            :label="scope.row.percent_success" />
        </template>
    </el-table-column>
    <template #empty>
      <div class="flex items-center justify-center pt-8">
        <IconsTableDataNotFound />
      </div>
    </template>
  </el-table>
  <div v-show="campaigns.items.length > 0"
    class="flex flex-row justify-between items-center pt-4">
    <div>
      <SharedSelect v-model="query.limit" :items="PAGE_ROWS" class="!w-[75px]" />
    </div>
    <div> <el-pagination v-model:current-page="query.page" :pager-count="pagerCount" layout="prev, pager, next" :total="campaigns.total" /> </div>
  </div>
</template>

<script setup lang="ts">
import useCampaignComposable from '~/composables/campaign/use.campaign.composable';
import usePagerCountComposable from '~/composables/table/use.pager.count.composable';
import { PAGE_ROWS } from '~/utils/constants/page.constant';
const { pagerCount } = usePagerCountComposable()

const {get, campaigns, query} = useCampaignComposable()
await get()


</script>