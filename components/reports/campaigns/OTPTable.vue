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
        <shared-typography
          tag="span"
          variant="body-small"
          weight="medium"
          class="text-slate-600 dark:text-white"
          :label="scope.row.to"
        />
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
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600 dark:text-white"
            :label="scope.row.from"
          />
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
          <shared-pending-tag v-if="!scope.row.status" :text="'Sending'" />
          <SharedTagsSuccessTag
            v-else-if="scope.row.status === 'SEND_SUCCESS'"
            :text="$t('network_success')"
          />
          <SharedTagsSuccessTag
            v-else-if="scope.row.status === 'DR_SUCCESS'"
            :text="$t('send_success_dr')"
          />
          <SharedTagsDangerTag
            v-else-if="scope.row.status === 'DR_FAIL'"
            :text="$t('network_fail')"
          />
          <SharedTagsDangerTag
            v-else-if="scope.row.status === 'SEND_FAIL'"
            :text="$t('send_fail_dr')"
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
            :label="$t('status_dr')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex items-center justify-center">
          <SharedTagsProcessingTag
            v-if="
              !scope.row.status_dr ||
              scope.row.status_dr.toUpperCase() === 'PROCESS'
            "
            :text="$t('report.status.sending')"
          />
          <SharedTagsSuccessTag
            v-else-if="scope.row.status_dr.toUpperCase() === 'DELIVERED'"
            :text="$t('report.status.delivered')"
          />
          <SharedTagsSuccessTag
            v-else-if="scope.row.status_dr.toUpperCase() === 'DR_SUCCESS'"
            :text="$t('send_success_dr')"
          />
          <SharedTagsDangerTag
            v-else-if="scope.row.status_dr.toUpperCase() === 'FAIL'"
            :text="$t('report.status.fail')"
          />
          <SharedTagsDangerTag
            v-else-if="scope.row.status_dr.toUpperCase() === 'BLOCK'"
            :text="$t('report.status.blocklist')"
          />
          <SharedTagsDangerTag
            v-else-if="scope.row.status_dr.toUpperCase() === 'INVALIDMSN'"
            :text="$t('report.status.invalid_msn')"
          />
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
