<template>
  <el-table :data="tableData" header-cell-class-name="table-header"
    :class="`w-100 ${tableData.length > 0 && '!max-h-[762px] !overflow-auto'}`">
    <el-table-column width="160">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('date')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.date" />
      </template>
    </el-table-column>
    <el-table-column :label="$t('sms.name')" width="230">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap" :label="$t('type')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.type" />
      </template>
    </el-table-column>
    <el-table-column min-width="130">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 text-nowrap" :label="$t('from')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.from" />
      </template>
    </el-table-column>
    <el-table-column min-width="130">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800" :label="$t('branch_sent_id')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.branchSentId" />
      </template>
    </el-table-column>

    <el-table-column min-width="120px">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('cost')" />
      </template>
      <template #default="scope">
          <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
            :label="scope.row.cost" />
        </template>
    </el-table-column>

    <el-table-column min-width="120px">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('status')" />
      </template>
      <template #default="scope">
          <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
            :label="scope.row.status" />
        </template>
    </el-table-column>

    <el-table-column min-width="120px">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('number_of_recipients')" />
      </template>
      <template #default="scope">
          <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
            :label="scope.row.noRecipients" />
        </template>
    </el-table-column>

    <el-table-column min-width="140px">
      <template #header>
        <div class="flex items-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800 dark:text-secondary-250"
            :label="$t('order.action')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center gap-5 py-2">
          <IconsEyeOpen class="flex-shrink-0 transition-all hover:scale-125 cursor-pointer"/>
          <IconsPencil class="flex-shrink-0 transition-all hover:scale-125 cursor-pointer"/>
          <IconsCopy class="flex-shrink-0 transition-all hover:scale-125 cursor-pointer"/>
          <IconsTrash class="flex-shrink-0 transition-all hover:scale-125 cursor-pointer"/>
        </div>
      </template>
    </el-table-column>
    <template #empty>
      <div class="flex items-center justify-center pt-8">
        <IconsTableDataNotFound />
      </div>
    </template>
  </el-table>
  <div v-show="tableData.length > 0"
    class="flex flex-row justify-between items-center pt-4">
    <div>
      <SharedSelect :items="PAGE_ROWS" class="!w-[75px]" />
    </div>
    <div> <el-pagination :pager-count="pagerCount" layout="prev, pager, next" /> </div>
  </div>
</template>

<script setup lang="ts">
import usePagerCountComposable from '~/composables/table/use.pager.count.composable';
import { PAGE_ROWS } from '~/utils/constants/page.constant';
const { pagerCount } = usePagerCountComposable()

const tableData = [
  {
    date: "2025-04-01",
    type: "Transfer",
    from: "Warehouse A",
    branchSentId: "BR-20250401-001",
    cost: "$1,250.00",
    status: "Sent",
    noRecipients: 3,
  },
  {
    date: "2025-04-03",
    type: "Dispatch",
    from: "Main Office",
    branchSentId: "BR-20250403-009",
    cost: "$980.00",
    status: "Pending",
    noRecipients: 2,
  },
  {
    date: "2025-04-05",
    type: "Transfer",
    from: "Warehouse B",
    branchSentId: "BR-20250405-004",
    cost: "$1,480.00",
    status: "Delivered",
    noRecipients: 4,
  },
  {
    date: "2025-04-06",
    type: "Dispatch",
    from: "Branch C",
    branchSentId: "BR-20250406-012",
    cost: "$730.00",
    status: "Cancelled",
    noRecipients: 1,
  },
  {
    date: "2025-04-08",
    type: "Transfer",
    from: "Depot D",
    branchSentId: "BR-20250408-015",
    cost: "$1,100.00",
    status: "Sent",
    noRecipients: 2,
  }
];



</script>