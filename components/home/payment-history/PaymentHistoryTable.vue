<template>
  <el-table :data="creditLogs.items" header-cell-class-name="table-header" 
    :class="`${ creditLogs.items.length > 0 && '!max-h-[762px] !overflow-auto' }`">
    <el-table-column width="160">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'User'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.customer.fullname"
        />
      </template>
    </el-table-column>
    <el-table-column label="Name" width="230">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap"
          :label="'Created At'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.created_at"
        />
      </template>
    </el-table-column>
    <el-table-column>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Amount'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.amount"
        />
      </template>
    </el-table-column>
    <el-table-column>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Before'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.before"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="120px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'After'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.after"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="140px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Type'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600"
          :label="CREDIT_LOG_TYPES[scope.row.type as CreditLogType]"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="120px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Description'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.description"
        />
      </template>
    </el-table-column>
    <template #empty>
      <div class="flex items-center justify-center pt-8">
       <IconsTableDataNotFound/>
      </div>
    </template>
  </el-table>
  <div v-show="creditLogs.items.length > 0" class="flex flex-row justify-between items-center pt-4">
    <div>
      <SharedSelect 
        v-model="query.limit"   
        :items="PAGE_ROWS" 
        class="!w-[75px]"
      /> 
    </div>
    <div> <el-pagination v-model:current-page="query.page" :pager-count="pagerCount" layout="prev, pager, next" :total="creditLogs.total" /> </div>
  </div>
</template>

<script setup lang="ts">
import useCreditLogComposable from '~/composables/payment/use.credit.log.composable';
import usePagerCountComposable from '~/composables/table/use.pager.count.composable';
import { CREDIT_LOG_TYPES, type CreditLogType } from '~/utils/constants/creditlog';
import { PAGE_ROWS } from '~/utils/constants/page.constant';

const { pagerCount } = usePagerCountComposable()
const { creditLogs, query,  get } = useCreditLogComposable()
await get()
</script>