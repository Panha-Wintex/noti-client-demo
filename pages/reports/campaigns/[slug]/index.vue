<template>
  <div class="w-full min-h-screen max-w-screen">
    <div class="grid grid-cols-1 xl:grid-cols-8 xl:grid-rows-14 gap-2 h-full">
      <!-- Campaign Info -->
      <CampaignReportPanel ref="campaignInfoContainerRef" :title="$t('campaign_information')"
        class="xl:col-span-4 xl:row-span-5">
        <div class="h-[205px] flex flex-col xl:gap-2 justify-between">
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
                <IconsCopy class="text-primary-400 w-5 h-5 xl:w-4 xl:h-4 transition-all" />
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

      <!-- Recipient -->
      <CampaignReportPanel :title="$t('recipient')" class="xl:hidden">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex gap-4 w-full">
            <div
              class="text-info bg-info/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-info/40 w-[68px] h-[68px]">
              <IconsGroup3 class="w-8 h-8" />
            </div>
            <div class="flex flex-col justify-between">
              <shared-typography tag="p" variant="body-small" class="text-secondary-700"
                :label="$t('report.contacts')" />
              <shared-typography tag="h1" variant="headline-1" weight="medium" class="!text-[40px]/[40px]"
                :label="formatNumberWithCommas(useGetOverview?.item?.value?.cache?.contact_count ?? 0)" />
            </div>
          </div>

          <NuxtLink :to="`/reports/campaigns/${slug}/sms-detail`">
            <SharedButton variants="outline" :loading="loadingSMS == 'loading'">
              <div class="flex gap-2 items-center">
                <el-icon>
                  <DataBoard />
                </el-icon>
                <SharedTypography :label="$t('sms_details')" weight="medium" tag="p" variant="body-small" />
              </div>
            </SharedButton>
          </NuxtLink>
        </div>
      </CampaignReportPanel>

      <!-- Success SMS -->
      <CampaignReportPanel :title="$t('success_sms')" class="@container xl:col-span-2 xl:row-span-2 h-auto">
        <div class="flex gap-4 w-full">
          <div
            class="text-success bg-success/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-success/40 w-[68px] h-[68px]">
            <IconsCheckMark class="w-8 h-8" />
          </div>
          <div class="flex flex-col justify-between">
            <shared-typography tag="p" variant="body-small" class="text-secondary-700" :label="$t('report.contacts')" />
            <shared-typography tag="h1" variant="headline-1" weight="medium" class="!text-[40px]/[40px]"
              :label="formatNumberWithCommas(useGetOverview?.item?.value?.cache?.dr_delivered_count ?? 0)" />
          </div>
        </div>
      </CampaignReportPanel>

      <!-- Failed SMS -->
      <CampaignReportPanel :title="$t('failed_sms')" class="xl:col-span-2 xl:row-span-2">
        <div class="flex gap-4 w-full">
          <div
            class="text-error bg-error/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-error/40 w-[68px] h-[68px]">
            <IconsCross class="w-8 h-8" />
          </div>
          <div class="flex flex-col justify-between">
            <shared-typography tag="p" variant="body-small" class="text-secondary-700 line-clamp-1"
              :label="$t('report.failed_messages')" />
            <shared-typography tag="h1" variant="headline-1" weight="medium" class="!text-[40px]/[40px]"
              :label="formatNumberWithCommas(useGetOverview?.item?.value?.cache?.dr_fail_count ?? 0)" />
          </div>
        </div>
      </CampaignReportPanel>

      <!-- Success Radial stroke chart Graph -->
      <SharedPanel class="flex flex-col justify-center items-center xl:col-span-2 xl:row-span-5">
        <div v-if="isMounted">
          <SharedChartsDynamic :series="[useGetOverview?.item?.value.percent_success ?? 0]"
            :options="radialChartOptions" />
          <div class="flex justify-center gap-[50px]">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-success rounded-full" />
              <SharedTypography tag="p" variant="body-medium" :label="t('report.success')" />
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-error rounded-full" />
              <SharedTypography tag="p" variant="body-medium" :label="t('report.failed')" />
            </div>
          </div>
        </div>
        <LoaderRing v-else class="text-primary-300 w-[40px] md:w-[80px] h-auto" />

      </SharedPanel>

      <!-- Failed Polar chart Graph -->
       <!-- <SharedPanel class="@container xl:col-span-2 xl:row-span-5">
        <div class="flex justify-center items-center h-full">
          <SharedChartsDynamic v-if="isMounted" :series="[
            smsStats.totalFailed,
            smsStats.totalBlocked,
            smsStats.totalExpired,
            smsStats.totalInvalidSms,
            smsStats.totalWaitingDr
          ]" :options="polarChartOptions" :width="300" />
          <LoaderRing v-else class="text-primary-300 w-[40px] md:w-[80px] h-auto" />
        </div>
      </SharedPanel> -->

      <SharedPanel class="@container xl:col-span-2 xl:row-span-5">
        <div class="flex justify-center items-center h-full">
          <SharedChartsDynamic v-if="isMounted" :series="[21000, 10000, 3000]" :options="polarChartOptions" :width="300" />
          <LoaderRing v-else class="text-primary-300 w-[40px] md:w-[80px] h-auto" />
        </div>
      </SharedPanel>

      <SharedPanel class="flex flex-col justify-center items-center xl:col-span-2 xl:row-span-5">
        <div v-if="isMounted" class="w-full h-full">
          <SharedChartsDynamic :series="[{
            data: [21000, 10000, 3000]
          }]"
          :options="columnChartOptions" 
          :height="'299'"
          />
        </div>
        <LoaderRing v-else class="text-primary-300 w-[40px] md:w-[80px] h-auto" />

      </SharedPanel>

      <!-- Recipient -->
      <CampaignReportPanel :title="$t('recipient')" class="hidden xl:block xl:col-span-4 xl:row-span-2">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex gap-4 w-full">
            <div
              class="text-info bg-info/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-info/40 w-[68px] h-[68px]">
              <IconsGroup3 class="w-8 h-8" />
            </div>
            <div class="flex flex-col justify-between">
              <shared-typography tag="p" variant="body-small" class="text-secondary-700"
                :label="$t('report.contacts')" />
              <shared-typography tag="h1" variant="headline-1" weight="medium" class="!text-[40px]/[40px]"
                :label="formatNumberWithCommas(useGetOverview?.item?.value?.cache?.contact_count ?? 0)" />
            </div>
          </div>

          <NuxtLink :to="`/reports/campaigns/${slug}/sms-detail`">
            <SharedButton variants="outline" :loading="loadingSMS == 'loading'">
              <div class="flex gap-2 items-center">
                <el-icon>
                  <DataBoard />
                </el-icon>
                <SharedTypography :label="$t('sms_details')" weight="medium" tag="p" variant="body-small" />
              </div>
            </SharedButton>
          </NuxtLink>

          <!-- <ReportsCampaignsDialogSMSDetails @status="(s: any) => loadingSMS = s">
            <SharedButton variants="outline" :loading="loadingSMS == 'loading'">
              <div class="flex gap-2 items-center">
                <el-icon>
                  <DataBoard />
                </el-icon>
                <SharedTypography :label="$t('sms_details')" weight="medium" tag="p" variant="body-small" />
              </div>
            </SharedButton>
          </ReportsCampaignsDialogSMSDetails> -->
        </div>
      </CampaignReportPanel>

      <!-- Remark -->
      <CampaignReportPanel :title="$t('remark')" class="xl:col-span-8 xl:row-span-4">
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
import { timeAsFormat } from "~/helpers/time";
import { useElementSize } from '@vueuse/core'
import { useTemplateRef } from 'vue'
import type { ApexOptions } from "apexcharts";
import { formatNumberWithCommas } from "~/helpers/number";

const route = useRoute();
const slug = route.params.slug as string;
const loadingSMS = ref<"pending" | "loading" | "completed">("pending");
const useGetOverview = useGetOvervewComposable();
const campaignInfoContainerRef = useTemplateRef('campaignInfoContainerRef')
const campaignInfoContainer = useElementSize(campaignInfoContainerRef)
const { t } = useI18n()
const isMounted = ref<boolean>(false)

const initializeOverview = async () => {
  useGetOverview.uid.value = slug;
  await useGetOverview.getData();
}

const sending = ["NEW", "PROCESSING", "QUEUED", "SENDING"];
const failed = ["PAUSED", "FAILED", "CANCELLED"];

const radialChartOptions = ref<ApexOptions>();
const polarChartOptions = ref<ApexOptions>()
const columnChartOptions = ref<ApexOptions>()

const smsStats = computed(() => {
  const cache = useGetOverview?.item?.value?.cache;
  if (!cache) {
    return {
      totalFailed: 0,
      totalBlocked: 0,
      totalExpired: 0,
      totalInvalidSms: 0,
      totalWaitingDr: 0
    };
  }

  const totalFailed = cache.dr_fail_count ?? 0;
  const totalBlocked = cache.dr_blocklist_count ?? 0;
  const totalExpired = cache.dr_expired_count ?? 0;
  const totalInvalidSms = cache.dr_invalid_msn_count ?? 0;

  const totalFailedSMS = totalFailed + totalBlocked + totalExpired + totalInvalidSms
  const totalWaitingDr = (cache.delivered_count ?? 0) - ((cache.dr_delivered_count ?? 0) + totalBlocked + totalExpired + totalFailed + totalInvalidSms);

  return {
    totalFailed,
    totalBlocked,
    totalExpired,
    totalInvalidSms,
    totalWaitingDr,
    totalFailedSMS
  };
});

const formattedUid = computed(() => {
  if (!useGetOverview.item.value.uid) {
    return ''
  }
  return campaignInfoContainer.width.value < 390 ? `${useGetOverview.item.value.uid.slice(0, 5)}•••${useGetOverview.item.value.uid.slice(-4)}` : useGetOverview.item.value.uid
})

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

onMounted(async () => {
  radialChartOptions.value = {
    chart: { type: 'radialBar', offsetY: -10 },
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
            formatter: function (val: any) {
              return val + "%";
            }
          }
        }
      }
    },
    fill: { colors: ['#22C55E'] },
    stroke: { dashArray: 4 },
    labels: [t('report.success_rate')],
  }

  // polarChartOptions.value = {
  //   chart: { type: 'polarArea' },
  //   labels: [
  //     t('report.status.fail'),
  //     t('report.status.blocklist'),
  //     t('report.status.expired'),
  //     t('report.status.invalid_msn'),
  //     t('report.status.waiting_dr')
  //   ],
  //   fill: {
  //     colors: ['#D92D20', '#DC6803', '#F79009', '#FEC84B', '#FEDF89'],
  //     opacity: 0.8
  //   },
  //   stroke: {
  //     width: 1,
  //     colors: ['#D92D20', '#DC6803', '#F79009', '#FEC84B', '#FEDF89'],
  //   },
  //   yaxis: { show: false },
  //   legend: { position: 'bottom' },
  // }

    polarChartOptions.value = {
    chart: { type: 'polarArea' },
    labels: [
      t('success'),
      t('failed'),
      t('waiting dr'),
    ],
    fill: {
      colors: ['#22C55E', '#D92D20', '#FEC84B'],
      opacity: 0.8
    },
    stroke: {
      width: 1,
      colors: ['#22C55E', '#D92D20', '#FEC84B'],
    },
    yaxis: { show: false },
    legend: { position: 'bottom' },
  }


  columnChartOptions.value = {
    chart: {
      type: 'bar',
      events: {
        click: function(chart, w, e) {
          // console.log(chart, w, e)
        }
      }
    },
    colors: ['#22C55E', '#D92D20', '#FEC84B'],
    plotOptions: {
      bar: {
        columnWidth: '50%',
        distributed: true,
      }
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: '10'
      }
      
    },
    legend: {
      show: true
    },
    xaxis: {
      categories: [
        ['Success'],
        ['Failed'], 
        ['Waiting Dr']
      ],
      labels: {
        style: {
          colors: ['#22C55E', '#D92D20', '#FEC84B'],
          fontSize: '12px'
        }
      }
    }
  }

  await initializeOverview()
  isMounted.value = true
})

</script>
