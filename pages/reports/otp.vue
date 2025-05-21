<template>
  <div class="space-y-4">
    <div>
      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-4">
        <HomeDashboardReportCard v-for="send in sendReports" :icon="send.icon" :label="send.label" :value="send.value" class="w-full bg-white" />
      </div>
    </div>

    <SharedPanel>
      <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-6">
        <SharedTypography
          weight="bold"
          tag="h1"
          variant="body-extra-medium"
          :label="$t('menu.otp')"
        />
        <div class="flex">
          <SharedInput :prefixIcon="Search" v-model="useOTPReport.query.value.q" />
        </div>
      </div>

      <ReportsOtpTable :loading="useOTPReport.status.value" :data="useOTPReport.report.value.items" />
      <SharedPagination
        v-show="useOTPReport.report.value.items.length > 0"
        v-model:currentPage="useOTPReport.query.value.page"
        v-model:rows="useOTPReport.query.value.limit"
        :pageSize="useOTPReport.query.value.limit"
        :total="useOTPReport.report.value.total"
      />
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import { ReportsOtpTable } from "#components";
import Fail from "~/components/icons/report/Fail.vue";
import OpenedMail from "~/components/icons/report/OpenedMail.vue";
import Send from "~/components/icons/report/Send.vue";
import Success from "~/components/icons/report/Success.vue";
import Search from "~/components/icons/Search.vue";
import useOTPReportComposable from "~/composables/report/use.otp.composable";
import useOTPCardComposable from "~/composables/report/use.otp.card.composable";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

const useOTPReport = useOTPReportComposable();
const useOTPCard = useOTPCardComposable();
const { t } = useI18n();
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

const sendReports = computed(() => ({
  total_contact: {
    icon: Send,
    label: t('report.number_of_all_contact'),
    value: useOTPCard.card.value.total_contact,
  },
  total_success: {
    icon: Success,
    label: t('home.sent_success'),
    value: useOTPCard.card.value.total_success,
  },
  total_pending: {
    icon: OpenedMail,
    label: t('home.sent'),
    value: useOTPCard.card.value.total_pending,
  },
  total_fail: {
    icon: Fail,
    label: t('home.fail'),
    value: useOTPCard.card.value.total_fail,
  },
}));

loading.value = true
await useOTPReport.get();
await useOTPCard.getData();
loading.value = false

watch(
  () => useOTPReport.query,
  useDebounceFn(async () => await useOTPReport.get(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>
