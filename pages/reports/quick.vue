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
        class="flex flex-col md:flex-row md:justify-between md:items-center pb-6"
      ><SharedTypography
          weight="bold"
          tag="h1"
          variant="body-extra-medium"
          :label="$t('menu.quick_send')"
        />
        <div class="flex">
          <SharedInput
            :prefixIcon="Search"
            v-model="useQuickReport.query.value.q"
          />
        </div>
      </div>

      <ReportsQuickTable
        :loading="useQuickReport.status.value"
        :data="useQuickReport.report.value.items"
        @view="handleViewClick"
      />
      <SharedPagination
        v-show="useQuickReport.report.value.items.length > 0"
        v-model:currentPage="useQuickReport.query.value.page"
        v-model:rows="useQuickReport.query.value.limit"
        :pageSize="useQuickReport.query.value.limit"
        :total="useQuickReport.report.value.total"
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
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

const useQuickReport = useQuickReportComposable();
const useQuickCard = useQuickCardComposable();
const router = useRouter();
const { t } = useI18n();
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

const sendReports = computed(() => ({
  total_contact: {
    icon: Send,
    label: t('report.number_of_all_contact'),
    value: useQuickCard.card.value.total_contact,
  },
  total_success: {
    icon: Success,
    label: t('home.sent_success'),
    value: useQuickCard.card.value.total_success,
  },
  total_pending: {
    icon: OpenedMail,
    label: t('home.sent'),
    value: useQuickCard.card.value.total_pending,
  },
  total_fail: {
    icon: Fail,
    label: t('home.fail'),
    value: useQuickCard.card.value.total_fail,
  },
}));

const handleViewClick = (uid: string) => {
  router.push(`/sms/quick-send?uid=${uid}`);
};

loading.value = true
await useQuickReport.getData();
await useQuickCard.getData();
loading.value = false

watch(
  () => useQuickReport.query,
  useDebounceFn(
    async () => await useQuickReport.getData(),
    DEFAULT_DEBOUNCE_MS
  ),
  { deep: true }
);
</script>
