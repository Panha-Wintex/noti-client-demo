<template>
  <div class="w-full h-screen">
    <div class="grid grid-cols-8 grid-rows-14 gap-2 h-full">
      <!-- Campaign Info -->
      <CampaignReportPanel :title="$t('campaign_information')" class="col-span-4 row-span-5">
        <div class="h-[205px] flex flex-col md:gap-2 justify-between">
          <div class="flex gap-x-2 justify-between">
            <shared-typography tag="p" variant="body-small" weight="bold" :label="$t('report.campaign_name') + ':'" />
            <div class="flex gap-2 items-center">
              <shared-typography tag="p" variant="body-small" :label="useGetOverview.item.value.campaign_name"
                class="col-span-3 xl:col-span-4 line-clamp-1 cursor-text" />
            </div>
          </div>
          <div class="flex gap-x-2 justify-between">
            <shared-typography tag="p" variant="body-small" weight="bold" :label="$t('campaign_id') + ':'"
              class="text-nowrap" />

            <div class="flex gap-2 items-center">
              <shared-typography tag="p" variant="body-small" :label="formattedUid"
                class="col-span-3 xl:col-span-4 cursor-text" />

              <shared-copy :title="$t('copied_successfully')" :value="useGetOverview.item.value.uid ?? ''"
                class="-mt-0.5">
                <IconsCopy class="text-primary-400 w-5 h-5 md:w-4 md:h-4 transition-all" />
              </shared-copy>
            </div>
          </div>
          <div class="flex gap-x-2 justify-between">
            <shared-typography tag="p" variant="body-small" weight="bold" :label="$t('email') + ':'"
              class="text-nowrap" />

            <shared-typography tag="p" variant="body-small" :label="useGetOverview.item.value.email"
              class="col-span-3 xl:col-span-4 line-clamp-1" />
          </div>
          <div class="flex gap-x-2 justify-between">
            <shared-typography tag="p" variant="body-small" weight="bold" :label="$t('delivery_at') + ':'"
              class="text-nowrap" />

            <shared-typography tag="p" variant="body-small" :label="timeAsFormat(useGetOverview.item.value.delivery_at)"
              class="col-span-3 xl:col-span-4 line-clamp-1" />
          </div>
          <div class="flex gap-x-2 justify-between items-center">
            <shared-typography tag="p" variant="body-small" weight="bold" :label="$t('campaign_type') + ':'" />
            <div class="max-h-[33px]">
              <SharedTagsProcessingTag v-if="useGetOverview.item.value.upload_type == 'NORMAL'" :icon="false"
                :text="'Normal'" />
              <SharedTagsPendingTag v-else-if="useGetOverview.item.value.upload_type == 'FILE'" :icon="false"
                :text="'File'" />
            </div>
          </div>
          <div class="flex gap-x-2 justify-between items-center">
            <shared-typography tag="p" variant="body-small" weight="bold" :label="$t('status') + ':'" />
            <div class="max-h-[33px]">
              <SharedTagsProcessingTag v-if="
                handleStatus(useGetOverview.item.value.status) == 'Sending'
              " :icon="false" :text="'Sending'" />
              <SharedTagsSuccessTag v-else-if="
                handleStatus(useGetOverview.item.value.status) == 'Success'
              " :icon="false" :text="'Success'" />
              <SharedTagsDangerTag v-else-if="
                handleStatus(useGetOverview.item.value.status) == 'Failed'
              " :icon="false" :text="'Failed'" />
              <SharedTagsPendingTag v-else-if="
                handleStatus(useGetOverview.item.value.status) == 'Schedule'
              " :icon="false" :text="'Schedule'" />
            </div>
          </div>
        </div>

        <SharedCashback :uid="slug" :status="!useGetOverview.item.value.cashback_at" class="mt-3" />
      </CampaignReportPanel>

      <!-- Success SMS -->
      <CampaignReportPanel :title="$t('success_sms')" class="@container col-span-2 row-span-2 h-auto">
        <div class="flex gap-4 w-full">
          <div
            class="text-success bg-success/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-success/40 w-[68px] h-[68px]">
            <IconsCheckMark class="w-8 h-8" />
          </div>
          <div class="flex flex-col justify-between">
            <shared-typography tag="p" variant="body-small" class="text-secondary-700" :label="$t('Contacts')" />
            <shared-typography tag="h1" variant="headline-1" weight="medium" class="!text-[40px]/[40px]"
              :label="`${useGetOverview.item.value.cache.dr_delivered_count}`" />
          </div>
        </div>
      </CampaignReportPanel>

      <!-- Failed SMS -->
      <CampaignReportPanel :title="$t('failed_sms')" class="col-span-2 row-span-2">
        <div class="flex gap-4 w-full">
          <div
            class="text-error bg-error/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-error/40 w-[68px] h-[68px]">
            <IconsCross class="w-8 h-8" />
          </div>
          <div class="flex flex-col justify-between">
            <shared-typography tag="p" variant="body-small" class="text-secondary-700 line-clamp-1"
              :label="$t('Failed messages')" />
            <shared-typography tag="h1" variant="headline-1" weight="medium" class="!text-[40px]/[40px]"
              :label="`${useGetOverview.item.value.cache.dr_fail_count}`" />
          </div>
        </div>
      </CampaignReportPanel>

      <!-- Success Radial stroke chart Graph -->
      <SharedPanel class="col-span-2 row-span-5">
        <div class="flex justify-center items-center">
          <SharedChartsDynamic 
            :series="[useGetOverview?.item?.value?.cache?.dr_delivered_count ?? 0]" 
            :options="radialChartOptions" 
            width="300" 
          />
        </div>
        <div class="flex justify-between">
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 bg-success rounded-full"/>
            <SharedTypography tag="p" variant="body-medium" label="success"/>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 bg-error rounded-full"/>
            <SharedTypography tag="p" variant="body-medium" label="failed"/>
          </div>
        </div>
      </SharedPanel>

      <!-- Failed Polar chart Graph -->
      <SharedPanel class="@container col-span-2 row-span-5">
        <div class="flex justify-center items-center h-full">
          <SharedChartsDynamic 
            :series="[
              smsStats.totalFailed, 
              smsStats.totalBlocked,
              smsStats.totalExpired,
              smsStats.totalInvalidSms,
              smsStats.totalWaitingDr
            ]" 
            :options="polarChartOptions" 
            width="300"
          />
        </div>
      </SharedPanel>

      <!-- Recipient -->
      <CampaignReportPanel :title="$t('recipient')" class="col-span-4 row-span-2">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex gap-4 w-full">
            <div
              class="text-info bg-info/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-info/40 w-[68px] h-[68px]">
              <IconsGroup3 class="w-8 h-8" />
            </div>
            <div class="flex flex-col justify-between">
              <shared-typography tag="p" variant="body-small" class="text-secondary-700" :label="$t('Contacts')" />
              <shared-typography tag="h1" variant="headline-1" weight="medium" class="!text-[40px]/[40px]"
                :label="`${useGetOverview.item.value.cache.contact_count}`" />
            </div>
          </div>

          <ReportsCampaignsDialogSMSDetails @status="(s: any) => loadingSMS = s">
            <SharedButton variants="outline" :loading="loadingSMS == 'loading'">
              <div class="flex gap-2 items-center">
                <el-icon>
                  <DataBoard />
                </el-icon>
                <SharedTypography :label="$t('sms_details')" weight="medium" tag="p" variant="body-small" />
              </div>
            </SharedButton>
          </ReportsCampaignsDialogSMSDetails>
        </div>
      </CampaignReportPanel>

      <!-- Remark -->
      <CampaignReportPanel :title="$t('remark')" class="col-span-8 row-span-4">
        <div class="bg-secondary-150 rounded-lg">
          <div class="p-4">
            <shared-typography tag="span" variant="body-small" weight="medium" :label="$t('credit_refund_policy')"
              class="text-gray-600" />
          </div>
          <div class="border-t border-secondary-350 dark:border-secondary-750 px-6 mx-4">
            <ul class="list-disc mt-2 pb-2">
              <li class="mb-2">
                <shared-typography tag="span" variant="body-extra-small" weight="medium"
                  :label="$t('credit_refund_timing')" class="text-gray-600" />
              </li>
              <li class="mb-2">
                <shared-typography tag="span" variant="body-extra-small" weight="medium"
                  :label="$t('credit_refund_limit')" class="text-gray-600" />
              </li>
              <li class="mb-2">
                <shared-typography tag="span" variant="body-extra-small" weight="medium"
                  :label="$t('credit_refund_delay_info')" class="text-gray-600" />
              </li>
            </ul>
          </div>
        </div>
      </CampaignReportPanel>
    </div>
  </div>
</template>
<script setup lang="ts">
import useGetOvervewComposable from "~/composables/report/use.overview.composable";
import { DataBoard } from "@element-plus/icons-vue";
import { useWindowSize } from '@vueuse/core';
import { timeAsFormat } from "~/helpers/time";
import { BREAKPOINT } from "~/utils/constants/screen.constant";
import type { ApexOptions } from "apexcharts";

const route = useRoute();
const slug = route.params.slug as string;
const loadingSMS = ref<"pending" | "loading" | "completed">("pending");
const useGetOverview = useGetOvervewComposable();
const { width } = useWindowSize()

useGetOverview.uid.value = slug;
await useGetOverview.getData();

const sending = ["NEW", "PROCESSING", "QUEUED", "SENDING"];
const failed = ["PAUSED", "FAILED", "CANCELLED"];

const formattedUid = computed(() => {
  return width.value < BREAKPOINT.XL ? `${useGetOverview.item.value.uid.slice(0, 5)}•••${useGetOverview.item.value.uid.slice(-4)}` : useGetOverview.item.value.uid
})

const radialChartOptions = reactive<ApexOptions>({
  chart: {
    type: 'radialBar',
    offsetY: -10
  },
  plotOptions: {
    radialBar: {
      startAngle: -135,
      endAngle: 135,
      dataLabels: {
        name: {
          fontSize: '16px',
          color: undefined,
          offsetY: 120
        },
        value: {
          offsetY: 76,
          fontSize: '22px',
          color: undefined,
          formatter: function (val) {
            return val + "%";
          }
        }
      }
    }
  },
  fill: {
    colors: ['#22C55E']
  },
  stroke: {
    dashArray: 4
  },
  labels: ['success rate'],
})

const polarChartOptions = reactive<ApexOptions>({
  chart: {
    type: 'polarArea'
  },
  labels: ['Failed', 'Blocked', 'Expired', 'Invalid SMS', 'Waiting DR'],
  fill: {
    colors: ['#D92D20', '#DC6803', '#F79009', '#FEC84B', '#FEDF89'],
    opacity: 1
  },
  stroke: {
    width: 1,
    colors: ['#D92D20', '#DC6803', '#F79009', '#FEC84B', '#FEDF89'],
  },
  yaxis: {
    show: false
  },
  legend: {
    position: 'bottom'
  },
  plotOptions: {
    polarArea: {
      rings: {
        strokeWidth: 0
      },
      spokes: {
        strokeWidth: 0
      },
    }
  }
})



const smsStats = computed(() => {
  const cache = useGetOverview.item.value.cache;

  const totalFailed = cache?.dr_fail_count ?? 0;
  const totalBlocked = cache?.dr_blocklist_count ?? 0;
  const totalExpired = cache?.dr_expired_count ?? 0;
  const totalInvalidSms = cache?.dr_invalid_msn_count ?? 0;

  const totalWaitingDr = (cache?.delivered_count ?? 0) - ((cache?.dr_delivered_count ?? 0) + totalBlocked + totalExpired + totalFailed + totalInvalidSms);

  return {
    totalFailed,
    totalBlocked,
    totalExpired,
    totalInvalidSms,
    totalWaitingDr
  }
});

const handleStatus = (status: string) => {
  if (sending.includes(status)) {
    return "Sending";
  } else if (status === "DELIVERED") {
    return "Success";
  } else if (failed.includes(status)) {
    return "Failed";
  } else {
    return "Schedule";
  }
};

</script>
