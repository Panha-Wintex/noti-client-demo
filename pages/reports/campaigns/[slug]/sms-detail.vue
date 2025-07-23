<template>
  <SharedPanel>
    <div class="p-6 space-y-4">
      <NuxtLink :to="`/reports/campaigns/${slug}`">
        <div class="flex items-center gap-4 cursor-pointer">
          <IconsLongRightArrow class="rotate-180 text-black" />
          <SharedTypography
            weight="medium"
            tag="h1"
            variant="body-medium"
            :label="$t('back')"
          />
        </div>
      </NuxtLink>

      <div class="flex justify-between">
        <div class="max-w-[250px]">
          <SharedInput :prefixIcon="Search" v-model="useSMS.query.value.q" />
        </div>
        <div class="block">
          <SharedButton
            v-if="usePermissions.permission?.indexOf('export_reports') >= 0"
            variants="outline"
            :loading="useExportCampaignID.status.value === 'loading'"
            @click="useExportCampaignID.exportData()"
          >
            <div class="flex gap-2 items-center">
              <div
                v-if="useExportCampaignID.status.value != 'loading'"
                class="pb-1 rotate-180"
              >
                <UploadFileNoBg />
              </div>
              <SharedTypography
                :label="$t('export')"
                weight="medium"
                tag="p"
                variant="body-small"
              />
            </div>
          </SharedButton>
        </div>
      </div>

      <ReportsCampaignsOTPTable
        :data="useSMS.sms.value.items"
        :status="useSMS.status.value"
      />

      <SharedPagination
        v-show="useSMS.sms.value.items.length > 0"
        v-model:currentPage="useSMS.query.value.page"
        v-model:rows="useSMS.query.value.limit"
        :pageSize="useSMS.query.value.limit"
        :total="useSMS.sms.value.total"
      />
    </div>
  </SharedPanel>
</template>

<script lang="ts" setup>
import useSMSComposable from "~/composables/report/use.sms.details.composable";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import Search from "~/components/icons/Search.vue";
import UploadFileNoBg from "~/components/icons/UploadFileNoBg.vue";
import useExportCampaignIDComposable from "~/composables/export/use.export.campaign.id.composable";

defineProps({
  onCreateSuccess: {
    type: Function,
    default: () => {},
  },
});

const usePermissions = usePermissionsStore();
const route = useRoute();
const slug = route.params.slug as string;

const emit = defineEmits(["cancel", "status"]);
const useSMS = useSMSComposable();
useSMS.uid.value = slug;

const initializeSMSDetail = async () => {
  useSMS.query.value.q = "";
  useSMS.sms.value.items = [];
  useSMS.query.value.page = 1;
  useSMS.query.value.limit = 10;
  await useSMS.getData();
};

await initializeSMSDetail();
const useExportCampaignID = useExportCampaignIDComposable();
useExportCampaignID.uid.value = slug;

watch(
  () => useSMS.query,
  useDebounceFn(async () => await useSMS.getData(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>
