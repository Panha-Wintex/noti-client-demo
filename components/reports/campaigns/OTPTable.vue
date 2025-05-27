<template>
  <el-table
    :data="data"
    header-cell-class-name="table-header"
    v-loading="status === 'loading'"
    :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`"
  >
    <el-table-column min-width="200px">
      <template #header>
        <div class="flex items-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800 dark:text-secondary-250"
            :label="$t('created_at')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center">
          <div class="flex items-center">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              class="text-slate-600 dark:text-white"
              :label="timeAsFormat(scope.row.created_at)"
            />
          </div>
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="130px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="$t('phone')"
        />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" weight="medium" class="text-slate-600 dark:text-white" :label="scope.row.to" />
      </template>
    </el-table-column>
    <el-table-column min-width="130px">
      <template #header>
        <div class="w-full text-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800 dark:text-secondary-600"
            :label="$t('sender')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full text-center">
          <shared-typography tag="span" variant="body-small" weight="medium" class="text-slate-600 dark:text-white" :label="scope.row.from" />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="130px">
      <template #header>
        <div class="w-full text-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800 dark:text-secondary-600"
            :label="$t('usage_credit')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full text-center">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600 dark:text-white"
            :label="`${scope.row.cost}`"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="140px">
      <template #header>
        <div class="w-full flex items-center justify-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800 dark:text-secondary-250"
            :label="$t('status')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex items-center justify-center">
          <SharedTagsPendingTag v-if="scope.row.status === null" :text="$t('report.status.sending')" />
          <SharedTagsDangerTag
            v-else-if="scope.row.status.toLocaleLowerCase() === 'send_fail'"
            :text="$t('report.status.' + scope.row.status.toLocaleLowerCase())"
          />
          <SharedTagsSuccessTag v-else :text="$t('report.status.' + scope.row.status.toLocaleLowerCase())" />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="140px">
      <template #header>
        <div class="w-full flex items-center justify-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800 dark:text-secondary-250"
            :label="$t('status_dr')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex items-center justify-center">
          <SharedTagsNullTag v-if="scope.row.status_dr === null" />
          <SharedTagsPendingTag v-else-if="scope.row.status_dr.toLocaleLowerCase() === 'waiting_dr'" :text="$t('report.status.waiting_dr')" />
          <SharedTagsSuccessTag
            v-else-if="scope.row.status_dr.toLocaleLowerCase() === 'delivered'"
            :text="$t('report.status.' + scope.row.status_dr.toLocaleLowerCase())"
          />
          <SharedTagsDangerTag v-else :text="$t('report.status.' + scope.row.status_dr.toLocaleLowerCase())" />
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<script lang="ts" setup>
import type { IGetContactInfo } from "~/types/dto/report";
import { timeAsFormat } from "~/helpers/time";

defineProps({
  data: {
    type: Object as PropType<IGetContactInfo[]>,
    required: true,
  },
  status: {
    type: String as PropType<"pending" | "loading" | "completed">,
    required: true,
  },
});
</script>
