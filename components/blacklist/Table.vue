<template>
  <div>
    <el-table
      :data="useBlacklist.blacklist.value.items"
      header-cell-class-name="table-header"
      :class="`w-100 ${
        useBlacklist.blacklist.value.items.length > 0 &&
        '!max-h-[762px] !overflow-auto'
      }`"
    >
      <el-table-column prop="phone" min-width="150" sortable>
        <template #header>
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="'Phone'"
          />
        </template>
        <template #default="scope">
          <shared-typography
            tag="span"
            variant="body-small"
            class="text-slate-600"
            :label="scope.row.phone"
          />
        </template>
      </el-table-column>
      <el-table-column prop="reason" min-width="180" sortable>
        <template #header>
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="'Reason'"
          />
        </template>
        <template #default="scope">
          <shared-typography
            tag="span"
            variant="body-small"
            class="text-slate-600"
            :label="scope.row.reason"
          />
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
              :label="'Actions'"
            />
          </div>
        </template>
        <template #default="scope">
          <div class="flex items-center gap-5 py-2">
            <IconsPencil
              class="transition-all hover:scale-125 cursor-pointer"
              @click="handleEditClick(scope.row.uid)"
            />
            <IconsTrash
              class="transition-all hover:scale-125 cursor-pointer"
              @click="handleDeleteClick(scope.row.uid)"
            />
          </div>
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
        <SharedSelect
          v-model="useBlacklist.query.value.limit"
          :items="PAGE_ROWS"
          class="!w-[75px]"
        />
      </div>
      <div>
        <el-pagination
          v-model:current-page="useBlacklist.query.value.page"
          :pager-count="pagerCount"
          layout="prev, pager, next"
          :total="useBlacklist.blacklist.value.total"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PAGE_ROWS } from "~/utils/constants/page.constant";
import usePagerCountComposable from "~/composables/table/use.pager.count.composable";
import useBlacklistComposable from "~/composables/blacklist/use.blacklist.composable";

const useBlacklist = useBlacklistComposable();

const { pagerCount } = usePagerCountComposable();

const handleEditClick = async (uid: string) => {};

const handleDeleteClick = async (uid: string) => {};

await useBlacklist.get();
</script>
