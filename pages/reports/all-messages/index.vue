<template>
  <div class="space-y-4">
    <div>
      <div class="grid lg:grid-cols-4 gap-4">
        <SharedSelect :items="[]" placeholder="Branch" />
        <SharedSelect :items="[]" placeholder="Type" />
        <SharedSelect :items="[]" placeholder="Sender" />
        <el-date-picker v-model="date" type="date" placeholder="Date" class="!w-full !h-[46px]" />
      </div>

      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-4">
        <HomeDashboardReportCard v-for="send in sendReports" :icon="send.icon" :label="send.label" :value="send.value"
          class="w-full bg-white" />
      </div>
    </div>

    <SharedPanel>
      <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-6">
        <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" :label="$t('all_messages')" />
        <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
          <div class="w-full">
            <SharedInput :prefixIcon="Search" />
          </div>
          <div>
            <SharedButton variants="outline">
              <div class="flex gap-2 items-center">
                <div class="pb-1">
                  <UploadFileNoBg class="text-primary"/>
                </div>
                <SharedTypography :label="$t('export')" weight="medium" tag="p" variant="body-small" />
              </div>
            </SharedButton>
          </div>
        </div>
      </div>

      <div class="">
        <ReportsAllMessagesTable />
      </div>

    </SharedPanel>
  </div>

</template>

<script setup lang="ts">
import Fail from '~/components/icons/report/Fail.vue';
import OpenedMail from '~/components/icons/report/OpenedMail.vue';
import Send from '~/components/icons/report/Send.vue';
import Success from '~/components/icons/report/Success.vue';
import Search from '~/components/icons/Search.vue';
import UploadFileNoBg from '~/components/icons/UploadFileNoBg.vue';

const { t } = useI18n();
const date = ref()
const sendReports = [
  {
    icon: Send,
    label: t('report.number_of_all_contact'),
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
