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
        <SharedTagsPendingTag
          v-if="
            scope.row.status_otp === 'NON_VERIFY' &&
            scope.row.status_dr === 'WAITING_DR'
          "
          :text="$t('report.status.sending')"
        />

        <SharedTagsDangerTag
          v-else-if="
            scope.row.status_otp === 'NON_VERIFY' &&
            scope.row.status_dr !== 'DELIVERED'
          "
          :text="$t('report.status.fail')"
        />

        <SharedTagsDangerTag
          v-else-if="scope.row.status_otp === 'VERIFIED'"
          :text="$t('report.status.verified_otp')"
        />

        <SharedTagsProcessingTag
          v-else-if="scope.row.status_otp === 'NON_VERIFY'"
          :text="$t('report.status.verifying_otp')"
        />

        <SharedTagsDangerTag
          v-else-if="scope.row.status_otp === 'EXPIRED'"
          :text="$t('report.status.otp_expired')"
        />

        <SharedTagsDangerTag
          v-else
          :text="$t('report.status.verification_failed')"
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
  loading: "pending" | "loading" | "completed";
}

const props = defineProps<Props>();
</script>
