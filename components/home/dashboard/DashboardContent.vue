<template>
  <div>
    <div
      class="flex flex-col md:flex-row gap-4 bg-secondary-100 p-4 rounded-lg"
    >
      <div class="w-full flex gap-3">
        <DatePicker
          v-model="selectedFrom"
          :placeholder="$t('filter.start_date')"
        />

        <DatePicker
          v-model="selectedTo"
          :placeholder="$t('filter.end_date')"
        />
      </div>
    </div>

    <div class="space-y-4 pt-4">
      <div>
        <SharedTypography
          :label="$t('home.overview')"
          weight="bold"
          tag="p"
          variant="body-medium"
        />
      </div>

      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <HomeDashboardReportCard
          v-for="card in dashboardCards"
          :icon="card.icon"
          :label="card.label"
          :value="card.value"
        />
      </div>

      <!-- <div>
        <SharedTypography :label="'Report Send'" weight="medium" tag="p" variant="body-medium"/>
      </div>

      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <HomeDashboardReportCard v-for="send in sendReports" :icon="send.icon" :label="send.label" :value="send.value"
          class="w-full" />
      </div> -->
    </div>
  </div>
</template>

<script setup lang="ts">
import useDashboardCardComposable from "~/composables/home/use.dashboard.card.composable";
import DatePicker from "~/components/shared/DatePicker.vue";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import OpenedMail from "~/components/icons/report/OpenedMail.vue";
import Success from "~/components/icons/report/Success.vue";
import Fail from "~/components/icons/report/Fail.vue";
import Send from "~/components/icons/report/Send.vue";
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(utc);

const useDashboardCard = useDashboardCardComposable();
const { t } = useI18n();
const selectedFrom = ref<Date>();
const selectedTo = ref<Date>();
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

loading.value = true
await useDashboardCard.get();
loading.value = false

const dashboardCards = [
  {
    icon: Send,
    label: t("card.total_campaign"),
    value: useDashboardCard.report.value.total_campaign.total ?? 0,
  },
  {
    icon: Success,
    label: t("card.total_quicksend"),
    value: useDashboardCard.report.value.total_quicksend.total ?? 0,
  },
  {
    icon: OpenedMail,
    label: t("card.total_send_success"),
    value: useDashboardCard.report.value.total_send_success.total ?? 0,
  },
  {
    icon: Fail,
    label: t("card.total_send_fail"),
    value: useDashboardCard.report.value.total_send_fail.total ?? 0,
  },
];

onMounted(async() => {
  
} )

watch([selectedFrom, selectedTo], async () => {
  if (selectedFrom.value) {
    useDashboardCard.query.value.from = dayjs
      .tz(selectedFrom.value, "UTC")
      .format();
  }

  if (selectedTo.value) {
    useDashboardCard.query.value.to = dayjs.tz(selectedTo.value, "UTC").format();
  }

  await useDashboardCard.get();
});
</script>
