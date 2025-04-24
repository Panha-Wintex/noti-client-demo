<template>
  <div>
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
      <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" label="Blacklist"/>
      <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
        <div class="w-full">
          <SharedInput :prefixIcon="Search" v-model="useBlacklist.query.value.q" />
        </div>
      </div>
    </div>
    <el-table :data="useBlacklist.blacklist.value.items" v-on:sort-change="handleSortChange"  header-cell-class-name="table-header"
      :class="`w-100 ${useBlacklist.blacklist.value.items.length > 0 && '!max-h-[762px] !overflow-auto'}`">
      <el-table-column prop="phone" min-width="150" sortable>
        <template #header>
          <shared-typography tag="span" variant="body-extra-small" weight="medium" class="text-secondary-800"
            :label="'Phone'" />
        </template>
        <template #default="scope">
          <shared-typography tag="span" variant="body-small" class="text-slate-600" :label="scope.row.phone" />
        </template>
      </el-table-column>
      <el-table-column prop="reason" min-width="180"> 
        <template #header>
          <shared-typography tag="span" variant="body-extra-small" weight="medium" class="text-secondary-800"
            :label="'Reason'" />
        </template>
        <template #default="scope">
          <shared-typography tag="span" variant="body-small" class="text-slate-600" :label="scope.row.reason" />
        </template>
      </el-table-column>
      <template #empty>
        <div class="flex items-center justify-center pt-8">
          <IconsTableDataNotFound />
        </div>
      </template>
    </el-table>
    <div class="flex flex-row justify-between items-center pt-4">
      <div>
        <SharedSelect v-model="useBlacklist.query.value.limit" :items="PAGE_ROWS" class="!w-[75px]" />
      </div>
      <div>
        <el-pagination v-model:current-page="useBlacklist.query.value.page" :pager-count="pagerCount"
          layout="prev, pager, next" :total="useBlacklist.blacklist.value.total" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PAGE_ROWS } from '~/utils/constants/page.constant';
import usePagerCountComposable from '~/composables/table/use.pager.count.composable';
import useBlacklistComposable from '~/composables/blacklist/use.blacklist.composable';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import Search from '../icons/Search.vue';

const useBlacklist = useBlacklistComposable()

const { pagerCount } = usePagerCountComposable()

const handleSortChange = (value: {order: string, prop: string}) => {
  useBlacklist.query.value.order = value.prop
  useBlacklist.query.value.sort = value.order === 'descending' ? 'desc' : 'asc'
}

await useBlacklist.get()

watch(() => useBlacklist.query.value,
  useDebounceFn( async () => await useBlacklist.get(), DEFAULT_DEBOUNCE_MS ),
  { deep: true }
);

</script>