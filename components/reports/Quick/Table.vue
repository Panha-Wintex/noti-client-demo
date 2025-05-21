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
    <el-table-column min-width="180">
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
        <SharedTagsPendingTag v-if="scope.row.status === null" :text="$t('report.status.sending')" />
        <SharedTagsSuccessTag v-else-if="scope.row.status.toLocaleLowerCase() === 'send_success'" :text="$t('report.status.' + scope.row.status.toLocaleLowerCase())" />
        <SharedTagsSuccessTag v-else-if="scope.row.status.toLocaleLowerCase() === 'dr_success'" :text="$t('report.status.' + scope.row.status.toLocaleLowerCase())" />
        <SharedTagsSuccessTag v-else-if="scope.row.status.toLocaleLowerCase() === 'dr_fail'" :text="$t('report.status.' + scope.row.status.toLocaleLowerCase())" />
        <SharedTagsDangerTag v-else-if="scope.row.status.toLocaleLowerCase() === 'send_fail'" :text="$t('report.status.' + scope.row.status.toLocaleLowerCase())" />
      </template>
    </el-table-column>
    <el-table-column min-width="180">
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
        <SharedTagsPendingTag v-if="scope.row.status_dr === null" :text="$t('report.status.waiting_dr')" />
        <SharedTagsSuccessTag v-else-if="scope.row.status_dr.toLocaleLowerCase() === 'delivered'" :text="$t('report.status.' + scope.row.status_dr.toLocaleLowerCase())" />
        <SharedTagsDangerTag v-else :text="$t('report.status.' + scope.row.status_dr.toLocaleLowerCase())" />
      </template>
    </el-table-column>
    <!-- <el-table-column min-width="140">
      <template #header>
        <div class="flex items-center justify-end">
          <shared-typography tag="span" variant="body-extra-small" weight="medium"
            class="text-secondary-800 dark:text-secondary-250" :label="'Actions'" />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center justify-end gap-4 py-2">
          <IconsEyeOpen @click="emit('view', scope.row.uid)" class="transition-all hover:scale-125 cursor-pointer" />
        </div>
      </template>
    </el-table-column> -->
    <template #empty>
      <div class="flex items-center justify-center pt-8">
        <IconsTableDataNotFound />
      </div>
    </template>
  </el-table>
</template>

<script setup lang="ts">
import { timeAsFormat } from "~/helpers/time";
import type { BadgeStatus } from "~/types/common/status.badge.common";
import type { QuickReport, QuickStatus, StatusDR } from '~/types/dto/report'

interface Props {
  data: QuickReport[]
  loading: 'pending' | 'loading' | 'completed'
}

interface EmitEvents {
  (e: 'view', uid: string): void
}

const emit = defineEmits<EmitEvents>()

const props = defineProps<Props>()

const drStatus: Record<StatusDR, string> = {
  WAITING_DR: 'Waiting DR',
  DELIVERED: 'Delivered',
  FAIL: 'Fail',
  BLOCK: 'Block',
  EXPIRED: 'Expired',
  INVALIDMSN: 'Invalid Number',
  PROCESS: 'Sending',
  DR_SUCCESS: 'DR Success'
}

const status: Record<QuickStatus, string> = {
  SEND_SUCCESS : 'Send to network',
  SEND_FAIL : 'Failed to network',
  DR_SUCCESS : 'DR Success',
  DR_FAIL : 'DR Fail'
}

const drStatusToBadge: Record<StatusDR, BadgeStatus> = {
  WAITING_DR: 'pending',
  DELIVERED: 'completed',
  FAIL: 'error',
  BLOCK: 'cancelled',
  EXPIRED: 'expired',
  INVALIDMSN: 'cancelled',
  PROCESS: 'scheduled',
  DR_SUCCESS : 'completed'
}

const statusToBadge: Record<QuickStatus, BadgeStatus> = {
  SEND_SUCCESS : 'completed',
  SEND_FAIL : 'error',
  DR_SUCCESS : 'completed',
  DR_FAIL : 'error'
}


</script>
