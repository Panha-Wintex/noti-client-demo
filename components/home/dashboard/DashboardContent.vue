<template>
  <div>
    <div class="flex flex-col md:flex-row gap-4 bg-secondary-100 p-4 rounded-lg">
      <div class="w-full">
        <SharedSelect :placeholder="$t('type')" :items="items" />
      </div>
      <div class="w-full">
        <SharedSelect :placeholder="$t('sender')" :items="items" />
      </div>
      <div class="w-full flex gap-3 ">
        <el-date-picker v-model="value1" type="date" :placeholder="$t('date')" class="!w-full !h-[46px]" />
        <ElButton type="primary" class="!bg-primary-300 !h-[44px]">
          {{ $t('today') }}
        </ElButton>
      </div>
    </div>

    <div class="space-y-4 pt-4">
      <div>
        <SharedTypography :label="$t('home.credit_reports')" weight="medium" tag="p" variant="body-medium"/>
      </div>

      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <HomeDashboardReportCard v-for="credit in creditReports" :icon="credit.icon" :label="credit.label"
          :value="credit.value" />
      </div>

      <div>
        <SharedTypography :label="$t('home.report_send')" weight="medium" tag="p" variant="body-medium"/>
      </div>

      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <HomeDashboardReportCard v-for="send in sendReports" :icon="send.icon" :label="send.label" :value="send.value"
          class="w-full" />
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
import Credit from '../../icons/report/Credit.vue';
import Fail from '../../icons/report/Fail.vue';
import OpenedMail from '../../icons/report/OpenedMail.vue';
import Pending from '../../icons/report/Pending.vue';
import Send from '../../icons/report/Send.vue';
import Sending from '../../icons/report/Sending.vue';
import Success from '../../icons/report/Success.vue';
import Use from '../../icons/report/Use.vue';


const value1 = ref('')
const { t } = useI18n();

const items = [
  {
    label: 'item1',
    value: '1'
  }
]

const creditReports = [
  {
    icon: Credit,
    label: t('home.balance_credit'),
    value: 43000
  },
  {
    icon: Use,
    label: t('home.credit_use'),
    value: 4000
  },
  {
    icon: Sending,
    label: t('home.credit_sending'),
    value: 2900
  },
  {
    icon: Pending,
    label: t('home.credit_pending'),
    value: 200
  }
]

const sendReports = [
  {
    icon: Send,
    label: t('home.sms_send'),
    value: 43000
  },
  {
    icon: Success,
    label: t('home.sent_success'),
    value: 4000
  },
  {
    icon: OpenedMail,
    label: t('home.sent'),
    value: 2900
  },
  {
    icon: Fail,
    label: t('home.fail'),
    value: 200
  }
]


</script>
