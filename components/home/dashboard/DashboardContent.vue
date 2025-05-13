<template>
  <div>
    <div
      class="flex flex-col md:flex-row gap-4 bg-secondary-100 p-4 rounded-lg"
    >
      <div class="w-full">
        <SharedSelect placeholder="Type" :items="items" />
      </div>
      <div class="w-full">
        <SharedSelect placeholder="Sender" :items="items" />
      </div>
      <div class="w-full flex gap-3">
        <el-date-picker
          v-model="value1"
          type="date"
          placeholder="Date"
          class="!w-full !h-[46px]"
        />
        <ElButton type="primary" class="!bg-primary-400 !h-[44px]">
          Today
        </ElButton>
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

      <div>
        <SharedTypography
          :label="'Report Send'"
          weight="medium"
          tag="p"
          variant="body-medium"
        />
      </div>

      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <HomeDashboardReportCard
          v-for="send in sendReports"
          :icon="send.icon"
          :label="send.label"
          :value="send.value"
          class="w-full"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Credit from "../../icons/report/Credit.vue";
import Fail from "../../icons/report/Fail.vue";
import OpenedMail from "../../icons/report/OpenedMail.vue";
import Pending from "../../icons/report/Pending.vue";
import Send from "../../icons/report/Send.vue";
import Sending from "../../icons/report/Sending.vue";
import Success from "../../icons/report/Success.vue";
import Use from "../../icons/report/Use.vue";

const value1 = ref("");

const items = [
  {
    label: "item1",
    value: "1",
  },
];

const creditReports = [
  {
    icon: Credit,
    label: "Balance Credit",
    value: 43000,
  },
  {
    icon: Use,
    label: "Credit Use",
    value: 4000,
  },
  {
    icon: Sending,
    label: "Credit Sending",
    value: 2900,
  },
  {
    icon: Pending,
    label: "Credit Pending",
    value: 200,
  },
];

const sendReports = [
  {
    icon: Send,
    label: "SMS Send",
    value: 43000,
  },
  {
    icon: Success,
    label: "Sent Success",
    value: 4000,
  },
  {
    icon: OpenedMail,
    label: "Sent",
    value: 2900,
  },
  {
    icon: Fail,
    label: "Fail",
    value: 200,
  },
];
</script>
