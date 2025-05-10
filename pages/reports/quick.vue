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
            v-model="useQuickReport.query.value.q"
          />
        </div>
      </div>

      <ReportsQuickTable
        :data="useQuickReport.senders.value"
        :query="useQuickReport.query.value"
      />
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import Fail from "~/components/icons/report/Fail.vue";
import OpenedMail from "~/components/icons/report/OpenedMail.vue";
import Send from "~/components/icons/report/Send.vue";
import Success from "~/components/icons/report/Success.vue";
import Search from "~/components/icons/Search.vue";
import useQuickReportComposable from "~/composables/report/use.quick.composable";
import useQuickCardComposable from "~/composables/report/use.quick.card.composable";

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

const useQuickReport = useQuickReportComposable();
await useQuickReport.getData();

const useQuickCard = useQuickCardComposable();
await useQuickCard.getData();

sendReports.total_contact.value = useQuickCard.card.value.total_contact;
sendReports.total_success.value = useQuickCard.card.value.total_success;
sendReports.total_pending.value = useQuickCard.card.value.total_pending;
sendReports.total_fail.value = useQuickCard.card.value.total_fail;
</script>
