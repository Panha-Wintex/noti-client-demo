<template>
  <div>
    <div
      class="flex flex-col md:flex-row gap-4 bg-secondary-100 p-4 rounded-lg"
    >
      <div class="w-full flex gap-3">
        <DatePicker
          v-model="selectedFrom"
          label="From"
          placeholder="Pick a start date"
        />

        <DatePicker
          v-model="selectedTo"
          label="To"
          placeholder="Pick an end date"
        />
      </div>
    </div>

    <div class="space-y-4 pt-4">
      <div>
        <SharedTypography
          :label="'Credit Reports'"
          weight="medium"
          tag="p"
          variant="body-medium"
        />
      </div>

      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <HomeDashboardReportCard
          v-for="credit in creditReports"
          :icon="credit.icon"
          :label="credit.label"
          :value="credit.value"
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
import useCreditReportComposable from "~/composables/home/use.credit.report.composable";
import Credit from "../../icons/report/Credit.vue";
import Pending from "../../icons/report/Pending.vue";
import Sending from "../../icons/report/Sending.vue";
import Use from "../../icons/report/Use.vue";
import DatePicker from "~/components/shared/DatePicker.vue";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(utc);

const useCreditReport = useCreditReportComposable();
const selectedFrom = ref<Date>();
const selectedTo = ref<Date>();

await useCreditReport.get();

const creditReports = [
  {
    icon: Credit,
    label: "Balance Credit",
    value: useCreditReport.report.value.balance_credit,
  },
  {
    icon: Use,
    label: "Credit Use",
    value: useCreditReport.report.value.credit_used,
  },
  {
    icon: Sending,
    label: "Credit Sending",
    value: useCreditReport.report.value.credit_sending,
  },
  {
    icon: Pending,
    label: "Cash Back",
    value: useCreditReport.report.value.credit_cashback,
  },
];

watch([selectedFrom, selectedTo], async () => {
  if (selectedFrom.value) {
    useCreditReport.query.value.from = dayjs
      .tz(selectedFrom.value, "UTC")
      .format();
  }

  if (selectedTo.value) {
    useCreditReport.query.value.to = dayjs.tz(selectedTo.value, "UTC").format();
  }

  await useCreditReport.get();
});

// const sendReports = [
//   {
//     icon: Send,
//     label: 'SMS Send',
//     value: 43000
//   },
//   {
//     icon: Success,
//     label: 'Sent Success',
//     value: 4000
//   },
//   {
//     icon: OpenedMail,
//     label: 'Sent',
//     value: 2900
//   },
//   {
//     icon: Fail,
//     label: 'Fail',
//     value: 200
//   }
// ]
</script>
