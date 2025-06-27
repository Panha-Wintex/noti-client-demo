<template>
  <el-table :data="data" header-cell-class-name="table-header" v-loading="loading === 'loading'"
    :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`"
    @row-click="handleRowClick"
    >
    <el-table-column min-width="200">
      <template #header>
        <shared-typography tag="span" weight="bold" variant="body-extra-small"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('report.campaign_name')" />
      </template>
      <template #default="scope">
        <nuxt-link :to="localPath(`/reports/campaigns/${scope.row.uid}`)">
          <shared-typography tag="span" variant="body-small" weight="bold" class="text-slate-600" :label="scope.row.campaign_name" />
        </nuxt-link>
       
      </template>
    </el-table-column>
    <el-table-column label="Name" min-width="100">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap" :label="$t('menu.contacts')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.contact" />
      </template>
    </el-table-column>
    <el-table-column min-width="100">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium" class="text-secondary-800 text-nowrap"
          :label="$t('report.upload_type')" />
      </template>
      <template #default="scope">
        <div class="my-2 rounded-lg px-3 border border-1 border-secondary-250">
          <shared-typography tag="span" variant="body-extra-small" class="text-slate-600"
            :label="scope.row.upload_type" />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="200">
      <template #header>
        <div class="w-full text-center">
          <shared-typography tag="span" variant="body-extra-small" weight="medium"
            class="text-secondary-800 text-nowrap" :label="$t('delivered_at')" />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full text-center">
          <shared-typography tag="span" variant="body-small" class="text-slate-600"
            :label="timeAsFormat(scope.row.delivery_at) || '-'" />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="150">
      <template #header>
        <div class="w-full text-center">
          <shared-typography tag="span" variant="body-extra-small" weight="medium" class="text-secondary-800"
            :label="$t('status')" />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex justify-center">
          <SharedTagsSuccessTag v-if="scope.row.status.toLocaleLowerCase() === 'delivered'"
            :text="'report.status.delivered'" />
          <SharedTagsDangerTag v-else-if="scope.row.status.toLocaleLowerCase() === 'failed'"
            :text="'report.status.fail'" />
          <SharedTagsCancelledTag v-else-if="scope.row.status.toLocaleLowerCase() === 'cancelled'"
            :text="'data_status.cancelled'" />
          <SharedTagsProcessingTag v-else-if="scope.row.status.toLocaleLowerCase() === 'processing'"
            :text="'report.status.processing'" />
          <SharedTagsPendingTag v-else-if="scope.row.status.toLocaleLowerCase() === 'scheduled'"
            :text="'report.status.scheduled'" />
        </div>
      </template>
    </el-table-column>

    <el-table-column min-width="180px">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('report.success_rate')" />
      </template>
      <template #default="scope">
        <div class="my-4 w-full">
          <el-progress :stroke-width="8" :percentage="scope.row.percent_success" />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="180px" column-key="refund">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('report.refund')" />
      </template>
      <template #default="scope">
        <div class="flex items-center justify-center w-[150px]">
          <SharedCashback :uid="scope.row.uid" :status="!scope.row.cashback_at" />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="140px" column-key="action">
      <template #header>
        <div class="w-full flex items-center justify-center">
          <shared-typography tag="span" variant="body-extra-small" weight="medium"
            class="text-secondary-800 dark:text-secondary-250" :label="$t('order.action')" />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center justify-center gap-4 py-2 w-full">
          <nuxt-link :to="localPath(`/reports/campaigns/${scope.row.uid}`)">
            <div class="flex items-center justify-center">
              <IconsEyeOpen class="transition-all hover:scale-125 cursor-pointer" />
            </div>
          </nuxt-link>

          <div>
            <IconsNo v-if="scope.row.status.toLocaleLowerCase() === 'scheduled'" @click="emit('cancel', scope.row.uid)"
              class="w-[18px] h-[18px] transition-all hover:scale-125 cursor-pointer text-error" />
          </div>
        </div>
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
import type { BadgeStatus } from "~/types/common/status.badge.common";
import type { CampaignDTO, CampaignStatus } from "~/types/dto/campaign/campaign.dto";

interface Props {
  data: CampaignDTO[];
  loading: "pending" | "loading" | "completed";
}

interface EmitEvents {
  (e: "view", uid: string): void;
  (e: "cancel", uid: string): void;
  (e: "refund", uid: string): void;
}

const emit = defineEmits<EmitEvents>();

const props = defineProps<Props>();
const router = useRouter()
const statusToBadge: Record<CampaignStatus, BadgeStatus> = {
  DELIVERED: "completed",
  CANCELLED: "cancelled",
  PROCESSING: "pending",
  FAILED: "error",
  SCHEDULED: "scheduled",
};

const localPath = useLocalePath();

const handleRowClick = (row: any, column: any, event: Event) => {
  const columnKey = column.columnKey
  const uid = row.uid

  if(['action', 'refund'].includes(columnKey)){
    return
  }

  router.push(`/reports/campaigns/${uid}`)
}
</script>

<style scoped>
:deep(.el-progress__text) {
  font-size: 10px !important;
}
</style>
