<template>
  <el-table
    :data="data.items"
    header-cell-class-name="table-header"
    :class="`w-100 ${data.items.length > 0 && '!max-h-[762px] !overflow-auto'}`"
  >
    <el-table-column min-width="200">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800"
          :label="$t('created_at')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="timeAsFormat(scope.row.created_at)"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="130">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="$t('sender')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.from"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="80">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="$t('cost')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="`${scope.row.cost}`"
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
          :label="$t('status')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          v-if="!scope.row.status"
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('send_pending')"
        />
        <shared-typography
          v-else-if="scope.row.status === 'SEND_SUCCESS'"
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('network_success')"
        />
        <shared-typography
          v-else-if="scope.row.status === 'DR_SUCCESS'"
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('send_success_dr')"
        />
        <shared-typography
          v-else-if="scope.row.status === 'DR_FAIL'"
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('send_fail_dr')"
        />
        <shared-typography
          v-else-if="scope.row.status === 'SEND_FAIL'"
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('network_fail')"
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
          :label="$t('status_dr')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          v-if="
            scope.row.status_dr &&
            scope.row.status_dr.toUpperCase() === 'PROCESS'
          "
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('send_pending')"
        />
        <shared-typography
          v-else-if="scope.row.status === 'SEND_SUCCESS'"
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('network_success')"
        />
        <shared-typography
          v-else-if="
            scope.row.status_dr &&
            scope.row.status_dr.toUpperCase() === 'WAITING_DR'
          "
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('waitting_dr')"
        />
        <shared-typography
          v-else-if="
            scope.row.status_dr &&
            scope.row.status_dr.toUpperCase() === 'DELIVERED'
          "
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('delivered')"
        />
        <shared-typography
          v-else-if="
            scope.row.status_dr &&
            scope.row.status_dr.toUpperCase() === 'DR_SUCCESS'
          "
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('send_success_dr')"
        />
        <shared-typography
          v-else-if="
            scope.row.status_dr && scope.row.status_dr.toUpperCase() === 'FAIL'
          "
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('fail')"
        />
        <shared-typography
          v-else-if="
            scope.row.status_dr && scope.row.status_dr.toUpperCase() === 'BLOCK'
          "
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('block')"
        />
        <shared-typography
          v-else-if="
            scope.row.status_dr &&
            scope.row.status_dr.toUpperCase() === 'INVALIDMSN'
          "
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('invalidMsn')"
        />
      </template>
    </el-table-column>
    <!-- <el-table-column min-width="140px">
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
          <IconsTrash
            class="transition-all hover:scale-125 cursor-pointer"
            @click="handleDeleteClick(scope.row.uid)"
          />
        </div>
      </template>
    </el-table-column> -->
    <template #empty>
      <div class="flex items-center justify-center pt-8">
        <IconsTableDataNotFound />
      </div>
    </template>
  </el-table>
  <div
    v-show="data.items.length > 0"
    class="flex flex-row justify-between items-center pt-4"
  >
    <div>
      <SharedSelect
        v-model="query.limit"
        :items="PAGE_ROWS"
        class="!w-[75px]"
      />
    </div>
    <div>
      <el-pagination
        v-model:current-page="query.page"
        :pager-count="pagerCount"
        layout="prev, pager, next"
        :total="data.total"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import usePagerCountComposable from "~/composables/table/use.pager.count.composable";
import type { QuickReport } from "~/types/dto/report";
import type {
  PaginatedResult,
  PaginatedQuery,
} from "~/types/dto/pagination.dto";
import { PAGE_ROWS } from "~/utils/constants/page.constant";
import { timeAsFormat } from "~/helpers/time";

const { pagerCount } = usePagerCountComposable();

defineProps({
  data: {
    type: Object as PropType<PaginatedResult<QuickReport>>,
    required: true,
  },
  query: {
    type: Object as PropType<PaginatedQuery>,
    required: true,
  },
});
</script>
