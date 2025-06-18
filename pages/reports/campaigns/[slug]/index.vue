<template>
  <div class="w-full min-h-screen max-w-screen">
    <div class="grid grid-cols-1 xl:grid-cols-8 xl:grid-rows-14 gap-2 h-full">
      <!-- Campaign Info -->
      <div class="grid gap-2 xl:col-span-4 xl:row-span-7">
        <CampaignReportPanel
          ref="campaignInfoContainerRef"
          :title="$t('campaign_information')"
          class=""
        >
          <div class="h-[205px] flex flex-col xl:gap-2 justify-between">
            <div class="flex gap-x-2 justify-between">
              <shared-typography
                tag="p"
                variant="body-small"
                weight="bold"
                :label="$t('report.campaign_name') + ':'"
              />
              <div class="flex gap-2 items-center">
                <shared-typography
                  tag="p"
                  variant="body-small"
                  :label="useGetOverview.item.value.campaign_name"
                  class="col-span-3 xl:col-span-4 line-clamp-1 cursor-text"
                />
              </div>
            </div>
            <div class="flex gap-x-2 justify-between">
              <shared-typography
                tag="p"
                variant="body-small"
                weight="bold"
                :label="$t('campaign_id') + ':'"
                class="text-nowrap"
              />

              <div class="flex gap-2 items-center">
                <shared-typography
                  tag="p"
                  variant="body-small"
                  :label="formattedUid"
                  class="col-span-3 xl:col-span-4 cursor-text"
                />

                <shared-copy
                  :title="$t('copied_successfully')"
                  :value="useGetOverview.item.value.uid ?? ''"
                  class="-mt-0.5"
                >
                  <IconsCopy
                    class="text-primary-400 w-5 h-5 xl:w-4 xl:h-4 transition-all"
                  />
                </shared-copy>
              </div>
            </div>
            <div class="flex gap-x-2 justify-between">
              <shared-typography
                tag="p"
                variant="body-small"
                weight="bold"
                :label="$t('email') + ':'"
                class="text-nowrap"
              />

              <shared-typography
                tag="p"
                variant="body-small"
                :label="useGetOverview.item.value.email"
                class="col-span-3 xl:col-span-4 line-clamp-1"
              />
            </div>
            <div class="flex gap-x-2 justify-between">
              <shared-typography
                tag="p"
                variant="body-small"
                weight="bold"
                :label="$t('delivery_at') + ':'"
                class="text-nowrap"
              />

              <shared-typography
                tag="p"
                variant="body-small"
                :label="timeAsFormat(useGetOverview.item.value.delivery_at)"
                class="col-span-3 xl:col-span-4 line-clamp-1"
              />
            </div>
            <div class="flex gap-x-2 justify-between items-center">
              <shared-typography
                tag="p"
                variant="body-small"
                weight="bold"
                :label="$t('campaign_type') + ':'"
              />
              <div class="max-h-[33px]">
                <SharedTagsProcessingTag
                  v-if="useGetOverview.item.value.upload_type == 'NORMAL'"
                  :icon="false"
                  :text="'Normal'"
                />
                <SharedTagsPendingTag
                  v-else-if="useGetOverview.item.value.upload_type == 'FILE'"
                  :icon="false"
                  :text="'File'"
                />
              </div>
            </div>
            <div class="flex gap-x-2 justify-between items-center">
              <shared-typography
                tag="p"
                variant="body-small"
                weight="bold"
                :label="$t('status') + ':'"
              />
              <div class="max-h-[33px]">
                <SharedTagsProcessingTag
                  v-if="
                    handleStatus(useGetOverview.item.value.status) == 'Sending'
                  "
                  :icon="false"
                  :text="'Sending'"
                />
                <SharedTagsSuccessTag
                  v-else-if="
                    handleStatus(useGetOverview.item.value.status) == 'Success'
                  "
                  :icon="false"
                  :text="'Success'"
                />
                <SharedTagsDangerTag
                  v-else-if="
                    handleStatus(useGetOverview.item.value.status) == 'Failed'
                  "
                  :icon="false"
                  :text="'Failed'"
                />
                <SharedTagsPendingTag
                  v-else-if="
                    handleStatus(useGetOverview.item.value.status) == 'Schedule'
                  "
                  :icon="false"
                  :text="'Schedule'"
                />
              </div>
            </div>
          </div>

          <SharedCashback
            :uid="slug"
            :status="!useGetOverview.item.value.cashback_at"
            class="mt-3"
          />
        </CampaignReportPanel>

        <!-- Recipient -->
        <CampaignReportPanel :title="$t('recipient')" class="">
          <div class="flex flex-col sm:flex-row gap-4">
            <div class="flex gap-4 w-full">
              <div
                class="text-info bg-info/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-info/40 w-[68px] h-[68px]"
              >
                <IconsGroup3 class="w-8 h-8" />
              </div>
              <div class="flex flex-col justify-between">
                <shared-typography
                  tag="p"
                  variant="body-small"
                  class="text-secondary-700"
                  :label="$t('report.contacts')"
                />
                <shared-typography
                  tag="h1"
                  variant="headline-1"
                  weight="medium"
                  class="!text-[40px]/[40px]"
                  :label="
                    formatNumberWithCommas(
                      useGetOverview?.item?.value?.cache?.contact_count ?? 0
                    )
                  "
                />
              </div>
            </div>

            <NuxtLink :to="`/reports/campaigns/${slug}/sms-detail`">
              <SharedButton
                variants="outline"
                :loading="loadingSMS == 'loading'"
              >
                <div class="flex gap-2 items-center">
                  <el-icon>
                    <DataBoard />
                  </el-icon>
                  <SharedTypography
                    :label="$t('sms_details')"
                    weight="medium"
                    tag="p"
                    variant="body-small"
                  />
                </div>
              </SharedButton>
            </NuxtLink>
          </div>
        </CampaignReportPanel>
      </div>

      <!-- status panel -->
      <div class="grid xl:col-span-2 xl:row-span-7 h-auto gap-2">
        <CampaignReportPanel
          :title="$t('success_sms')"
          class="@container xl:col-span-2 xl:row-span-2 h-auto"
        >
          <div class="flex gap-4 w-full">
            <div
              class="text-success bg-success/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-success/40 w-[68px] h-[68px]"
            >
              <IconsCheckMark class="w-8 h-8" />
            </div>
            <div class="flex flex-col justify-between">
              <shared-typography
                tag="p"
                variant="body-small"
                class="text-secondary-700"
                :label="$t('report.contacts')"
              />
              <shared-typography
                tag="h1"
                variant="headline-1"
                weight="medium"
                class="!text-[40px]/[40px]"
                :label="
                  formatNumberWithCommas(
                    useGetOverview?.item?.value?.cache?.dr_delivered_count ?? 0
                  )
                "
              />
            </div>
          </div>
        </CampaignReportPanel>

        <CampaignReportPanel
          :title="$t('failed_sms')"
          class="xl:col-span-2 xl:row-span-2"
        >
          <div class="flex gap-4 w-full">
            <div
              class="text-error bg-error/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-error/40 w-[68px] h-[68px]"
            >
              <IconsCross class="w-8 h-8" />
            </div>
            <div class="flex flex-col justify-between">
              <shared-typography
                tag="p"
                variant="body-small"
                class="text-secondary-700 line-clamp-1"
                :label="$t('report.failed_messages')"
              />
              <shared-typography
                tag="h1"
                variant="headline-1"
                weight="medium"
                class="!text-[40px]/[40px]"
                :label="
                  formatNumberWithCommas(
                    useGetOverview?.item?.value?.cache?.dr_fail_count ?? 0
                  )
                "
              />
            </div>
          </div>
        </CampaignReportPanel>

        <CampaignReportPanel
          :title="$t('report.status.waiting_dr')"
          class="xl:col-span-2 xl:row-span-2"
        >
          <div class="flex gap-4 w-full">
            <div
              class="text-warning bg-warning/10 inline-flex justify-center items-center rounded-lg p-3.5 outline outline-1 outline-warning/40 w-[68px] h-[68px]"
            >
              <IconsTime class="w-8 h-8" />
            </div>
            <div class="flex flex-col justify-between">
              <shared-typography
                tag="p"
                variant="body-small"
                class="text-secondary-700 line-clamp-1"
                :label="$t('')"
              />
              <shared-typography
                tag="h1"
                variant="headline-1"
                weight="medium"
                class="!text-[40px]/[40px]"
                :label="formatNumberWithCommas(smsStats.totalWaitingDr)"
              />
            </div>
          </div>
        </CampaignReportPanel>
      </div>

      <!-- charts -->
      <CampaignReportPanel
        :title="$t('graph')"
        ref="chartPanelRef"
        :class="`flex flex-col justify-center xl:col-span-2 xl:row-span-7 h-auto`"
      >
        <div v-if="isMounted" class="grid items-center justify-center">
          <SharedChartsDynamic
            :series="[useGetOverview?.item?.value.percent_success ?? 0]"
            :options="radialChartOptions"
            width="225"
          />
        </div>
        <div v-else class="w-full flex justify-center">
          <LoaderRing class="text-primary-300 w-[40px] md:w-[80px] h-auto" />
        </div>

        <div v-if="isMounted" class="">
          <SharedChartsDynamic
            :series="[
              {
                data: [
                  smsStats.totalSuccess,
                  smsStats.totalFailedSMS,
                  smsStats.totalWaitingDr,
                ],
              },
            ]"
            :options="columnChartOptions"
            :height="'225'"
          />
        </div>
        <div v-else class="w-full flex justify-center">
          <LoaderRing class="text-primary-300 w-[40px] md:w-[80px] h-auto" />
        </div>
      </CampaignReportPanel>

      <!-- Remark -->
      <CampaignReportPanel
        :title="$t('remark')"
        class="xl:col-span-8 xl:row-span-4"
      >
        <div class="bg-secondary-150 rounded-lg">
          <div class="p-4">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              :label="$t('credit_refund_policy')"
              class="text-gray-600"
            />
          </div>
          <div
            class="border-t border-secondary-350 dark:border-secondary-750 px-6 mx-4"
          >
            <ul class="list-disc mt-2 pb-2">
              <li class="mb-2">
                <shared-typography
                  tag="span"
                  variant="body-extra-small"
                  weight="medium"
                  :label="$t('credit_refund_timing')"
                  class="text-gray-600"
                />
              </li>
              <li class="mb-2">
                <shared-typography
                  tag="span"
                  variant="body-extra-small"
                  weight="medium"
                  :label="$t('credit_refund_limit')"
                  class="text-gray-600"
                />
              </li>
              <li class="mb-2">
                <shared-typography
                  tag="span"
                  variant="body-extra-small"
                  weight="medium"
                  :label="$t('credit_refund_delay_info')"
                  class="text-gray-600"
                />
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
import { useElementSize } from "@vueuse/core";
import { useTemplateRef } from "vue";
import type { ApexOptions } from "apexcharts";
import { formatNumberWithCommas } from "~/helpers/number";

const route = useRoute();
const slug = route.params.slug as string;
const loadingSMS = ref<"pending" | "loading" | "completed">("pending");
const useGetOverview = useGetOvervewComposable();
const campaignInfoContainerRef = useTemplateRef("campaignInfoContainerRef");
const campaignInfoContainer = useElementSize(campaignInfoContainerRef);
const chartPanelRef = useTemplateRef("chartPanelRef");
const chartPanel = useElementSize(chartPanelRef);
const { t } = useI18n();
const isMounted = ref<boolean>(false);

const initializeOverview = async () => {
  useGetOverview.uid.value = slug;
  await useGetOverview.getData();
};

const sending = ["NEW", "PROCESSING", "QUEUED", "SENDING"];
const failed = ["PAUSED", "FAILED", "CANCELLED"];

const radialChartOptions = ref<ApexOptions>();
const polarChartOptions = ref<ApexOptions>();
const columnChartOptions = ref<ApexOptions>();

const smsStats = computed(() => {
  const cache = useGetOverview?.item?.value?.cache;

  const contactCount = cache?.contact_count ?? 0;
  const drBlockListCount = cache?.dr_blocklist_count ?? 0;
  const drDeliveredCount = cache?.dr_delivered_count ?? 0;
  const drExpiredCount = cache?.dr_expired_count ?? 0;
  const drFailedCount = cache?.dr_fail_count ?? 0;
  const drInvalidMsnCount = cache?.dr_invalid_msn_count ?? 0;
  const failedDeliveredCount = cache?.failed_delivered_count ?? 0;
  const notDeliveredCount = cache?.not_delivered_count ?? 0;

  const totalSuccess = drDeliveredCount;
  const totalFailedSMS =
    failedDeliveredCount +
    notDeliveredCount +
    drBlockListCount +
    drExpiredCount +
    drFailedCount +
    drInvalidMsnCount;
  const totalWaitingDr = contactCount - totalSuccess - totalFailedSMS;

  return {
    totalSuccess,
    totalFailedSMS,
    totalWaitingDr,
  };
});

const formattedUid = computed(() => {
  if (!useGetOverview.item.value.uid) {
    return "";
  }
  return campaignInfoContainer.width.value < 390
    ? `${useGetOverview.item.value.uid.slice(
        0,
        5
      )}•••${useGetOverview.item.value.uid.slice(-4)}`
    : useGetOverview.item.value.uid;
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

onMounted(async () => {
  radialChartOptions.value = {
    chart: { type: "radialBar", offsetY: -10 },
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 135,
        dataLabels: {
          name: {
            fontSize: "14px",
            color: undefined,
            offsetY: 120,
          },
          value: {
            offsetY: 76,
            fontSize: "16px",
            color: undefined,
            formatter: function (val: any) {
              return val + "%";
            },
          },
        },
      },
    },
    fill: { colors: ["#22C55E"] },
    stroke: { dashArray: 4 },
    labels: [t("report.success_rate")],
  };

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
    chart: { type: "polarArea" },
    labels: [
      t("report.success"),
      t("report.failed"),
      t("report.status.waiting_dr"),
    ],
    fill: {
      colors: ["#22C55E", "#D92D20", "#FEC84B"],
      opacity: 0.8,
    },
    stroke: {
      width: 1,
      colors: ["#22C55E", "#D92D20", "#FEC84B"],
    },
    yaxis: { show: false },
    legend: { position: "bottom" },
  };

  columnChartOptions.value = {
    chart: {
      type: "bar",
      events: {
        click: function (chart, w, e) {
          // console.log(chart, w, e)
        },
      },
    },
    colors: ["#22C55E", "#D92D20", "#FEC84B"],
    fill: {
      opacity: 0.7,
    },
    plotOptions: {
      bar: {
        columnWidth: "50%",
        distributed: true,
        dataLabels: {
          position: "top",
        },
      },
    },
    dataLabels: {
      enabled: true,
      offsetY: -18,
      style: {
        fontSize: "12px",
        colors: ["#304758"],
      },
      formatter: function (val: any) {
        if (!val) {
          return "";
        }
        if (val > 1000) {
          return Math.floor(val / 1000) + "k";
        }
        return val;
      },
    },
    legend: {
      show: false,
    },
    xaxis: {
      categories: [
        [t("report.success")],
        [t("report.failed")],
        [t("report.status.waiting_dr")],
      ],
      position: "bottom",
      labels: {
        style: {
          colors: ["#22C55E", "#D92D20", "#FEC84B"],
          fontSize: "12px",
        },
      },
    },
    yaxis: {
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: true,
        formatter: function (val: any) {
          if (val > 1000) {
            return Math.floor(val / 1000) + "k";
          }
          return val;
        },
      },
    },
  };

  await initializeOverview();
  isMounted.value = true;
});
</script>
