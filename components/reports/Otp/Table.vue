<template>
  <el-table
    v-loading="loading === 'loading'"
    :data="data"
    header-cell-class-name="table-header"
    :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`"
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
    <el-table-column min-width="130">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="$t('recipient')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.to"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="100">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="$t('report.otp_code')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.otp"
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
          :label="$t('report.ref_code')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.ref_code"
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
          v-if="scope.row.status_otp === 'NON_VERIFY'"
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('unverified')"
        />
        <shared-typography
          v-else-if="scope.row.status_otp === 'EXPIRED'"
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('expored')"
        />
        <shared-typography
          v-else-if="scope.row.status_otp === 'VERIFIED'"
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('verified')"
        />
        <shared-typography
          v-else-if="scope.row.status_otp === 'FAILED'"
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="$t('send_fail_dr')"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="200">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800"
          :label="$t('expired_at')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="timeAsFormat(scope.row.otp_valid_time)"
        />
      </template>
    </el-table-column>
    <template #empty>
      <div class="flex items-center justify-center pt-8">
        <IconsTableDataNotFound />
      </div>
    </template>
  </el-table>
</template>

<script setup lang="ts">
import { timeAsFormat } from "~/helpers/time";
import type { OTPReportDTO } from "~/types/dto/report";

interface Props {
  data: OTPReportDTO[];
  loading: 'pending' | 'loading' | 'completed'
}

const props = defineProps<Props>();
</script>
