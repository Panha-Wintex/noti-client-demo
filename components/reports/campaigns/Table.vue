<template>
  <el-table
    :data="data"
    header-cell-class-name="table-header"
    v-loading="loading === 'loading'"
    :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`"
  >
    <el-table-column min-width="160">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="$t('report.campaign_name')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.campaign_name"
        />
      </template>
    </el-table-column>
    <el-table-column label="Name" min-width="120">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap"
          :label="$t('menu.contacts')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.contact"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="150">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="$t('report.upload_type')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600"
          :label="scope.row.upload_type"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="200">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="'Delivered at'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600"
          :label="timeAsFormat(scope.row.delivery_at)"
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
          :label="'Status'"
        />
      </template>
      <template #default="scope">
        <SharedStatusBadge
          :label="scope.row.status"
          :variant="statusToBadge[scope.row.status as CampaignStatus] as BadgeStatus"
          class="w-[140px]"
        />
      </template>
    </el-table-column>

    <el-table-column min-width="180px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="$t('report.success_rate')"
        />
      </template>
      <template #default="scope">
        <div class="my-4 w-full">
          <el-progress
            :stroke-width="8"
            :percentage="scope.row.percent_success"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="140">
      <template #header>
        <div class="flex items-center justify-end">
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
        <div class="flex items-center justify-end gap-4 py-2">
          <nuxt-link :to="localPath(`/reports/campaigns/${scope.row.uid}`)">
            <IconsEyeOpen
              class="transition-all hover:scale-125 cursor-pointer"
            />
          </nuxt-link>

          <IconsNo
            v-if="scope.row.status.toLocaleLowerCase() === 'scheduled'"
            @click="emit('cancel', scope.row.uid)"
            class="w-[18px] h-[18px] transition-all hover:scale-125 cursor-pointer text-error"
          />
          <IconsRefund
            @click="emit('refund', scope.row.uid)"
            class="w-5 h-5 transition-all hover:scale-125 cursor-pointer"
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
</template>

<script setup lang="ts">
import { timeAsFormat } from "~/helpers/time";
import type { BadgeStatus } from "~/types/common/status.badge.common";
import type {
  CampaignDTO,
  CampaignStatus,
} from "~/types/dto/campaign/campaign.dto";

interface Props {
  data: CampaignDTO[];
  loading:  "pending" | "loading" | "completed";
}

interface EmitEvents {
  (e: "view", uid: string): void;
  (e: "cancel", uid: string): void;
  (e: "refund", uid: string): void;
}

const emit = defineEmits<EmitEvents>();

const props = defineProps<Props>();

const statusToBadge: Record<CampaignStatus, BadgeStatus> = {
  DELIVERED: "completed",
  CANCELLED: "cancelled",
  PROCESSING: "pending",
  FAILED: "error",
  SCHEDULED: "scheduled",
};

const localPath = useLocalePath();
</script>

<style scoped>
:deep(.el-progress__text) {
  font-size: 10px !important;
}
</style>
