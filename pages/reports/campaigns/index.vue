<template>
  <SharedPanel class="space-y-4">
    <div>
      <SharedCalender
        v-model:selected-range="selectedRange"
        v-model:selected-date="selectedDate"
      />
    </div>
    <div>
      <div
        class="flex flex-col md:flex-row md:justify-between md:items-center pb-4"
      >
        <SharedTypography
          weight="bold"
          tag="h1"
          variant="body-extra-medium"
          :label="$t('menu.campaigns')"
        />
        <div
          class="flex flex-col gap-4 justify-start md:flex-row md:justify-end"
        >
          <div class="w-full">
            <SharedInput
              :prefixIcon="Search"
              v-model="useCampaign.query.value.q"
            />
          </div>
          <SharedButton
            v-if="usePermissions.permission?.indexOf('export_campaigns') >= 0"
            variants="outline"
            :loading="useExportCampaign.status.value === 'loading'"
            @click="useExportCampaign.exportData()"
          >
            <div class="flex gap-2 items-center">
              <div
                v-if="useExportCampaign.status.value != 'loading'"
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

      <ReportsCampaignsTable
        :loading="useCampaign.status.value"
        :data="useCampaign.campaigns.value.items"
        @cancel="handleCancelClick"
      />
      <SharedPagination
        v-show="useCampaign.campaigns.value.items.length > 0"
        v-model:currentPage="useCampaign.query.value.page"
        v-model:rows="useCampaign.query.value.limit"
        :pageSize="useCampaign.query.value.limit"
        :total="useCampaign.campaigns.value.total"
      />
    </div>
  </SharedPanel>
</template>

<script setup lang="ts">
import Search from "~/components/icons/Search.vue";
import UploadFileNoBg from "~/components/icons/UploadFileNoBg.vue";
import type { SelectedRange } from "~/components/shared/Calender.vue";
import useCampaignComposable from "~/composables/campaign/use.campaign.composable";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import No from "~/components/icons/No.vue";
import useExportCampaignComposable from "~/composables/export/use.export.campaign.composable";

const usePermissions = usePermissionsStore();
const useCampaign = useCampaignComposable();
const alertDialogStore = useAlertDialogStore();
const useExportCampaign = useExportCampaignComposable();
const {
  isAlertDialogOpen,
  header,
  description,
  onConfirm,
  variants,
  confirmBtnLabel,
} = storeToRefs(alertDialogStore);
const selectedDate = ref<Date>();
const selectedRange = ref<SelectedRange>({
  from: null,
  to: null,
});

const handleCancelClick = async (uid: string) => {
  variants.value = "delete";

  header.value.title = "Cancel Campaign";
  header.value.icon = No;

  description.value =
    "Are you sure to Cancel this contact group? This action cannot be undone, so please confirm your decision.";

  onConfirm.value = async () => {
    await useCampaign.cancel(uid);
    await useCampaign.get();
  };

  confirmBtnLabel.value = "Cancel";

  isAlertDialogOpen.value = true;
};

await useCampaign.get();

watch(
  [selectedRange, selectedDate],
  async () => {
    if (!selectedRange.value.from && !selectedRange.value.to) {
      useCampaign.query.value.from = null;
      useCampaign.query.value.to = null;
      return;
    }
    useCampaign.query.value.from = selectedRange.value.from as string;
    useCampaign.query.value.to = selectedRange.value.to as string;
  },
  { deep: true }
);

watch(
  () => useCampaign.query,
  useDebounceFn(async () => await useCampaign.get(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>
