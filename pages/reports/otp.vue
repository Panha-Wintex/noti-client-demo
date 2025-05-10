<template>
  <div class="space-y-4">
    <div>
      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-4">
        <HomeDashboardReportCard
          v-for="send in sendReports"
          :icon="send.icon"
          :label="send.label"
          :value="send.value"
          class="w-full bg-white"
        />
      </div>
    </div>

    <SharedPanel>
      <div
        class="flex flex-col md:flex-row md:justify-end md:items-center pb-6"
      >
        <div class="flex">
          <SharedInput
            :prefixIcon="Search"
            v-model="useOTPReport.query.value.q"
          />
        </div>
      </div>

      <ReportsOtpTable
        :data="useOTPReport.senders.value"
        :query="useOTPReport.query.value"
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

const { t } = useI18n();
const sendReports = reactive({
  total_contact: {
    icon: Send,
    label: t('report.number_of_all_contact'),
    value: 43000,
  },
  total_success: {
    icon: Success,
    label: t('home.sent_success'),
    value: 4000,
  },
  total_pending: {
    icon: OpenedMail,
    label: t('home.sent'),
    value: 2900,
  },
  total_fail: {
    icon: Fail,
    label: t('home.fail'),
    value: 200,
  },
});

const useOTPReport = useOTPReportComposable();
await useOTPReport.getData();

const useOTPCard = useOTPCardComposable();
await useOTPCard.getData();

sendReports.total_contact.value = useOTPCard.card.value.total_contact;
sendReports.total_success.value = useOTPCard.card.value.total_success;
sendReports.total_pending.value = useOTPCard.card.value.total_pending;
sendReports.total_fail.value = useOTPCard.card.value.total_fail;
</script>
