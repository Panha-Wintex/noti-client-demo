<template>
  <div class="grid grid-cols-1 md:grid-cols-9 lg:grid-cols-9 gap-2">
    <div class="flex flex-col md:col-span-5 lg:col-span-3 xl:col-span-4 gap-2">
      <!-- Campaign Information -->
      <SharedPanel class="row-span-2 space-y-2">
        <shared-typography
          tag="h1"
          variant="headline-6"
          weight="semibold"
          :label="'Campaign Information'"
        />
        <div class="h-[205px] flex flex-col md:gap-2 justify-between">
          <div class="flex gap-x-2">
            <shared-typography
              tag="p"
              variant="body-medium"
              weight="bold"
              :label="'campaign name :'"
            />
            <shared-typography
              tag="p"
              variant="body-medium"
              :label="useGetOvervew.item.value.campaign_name"
              class="col-span-3 xl:col-span-4"
            />
          </div>
          <div class="flex gap-x-2">
            <shared-typography
              tag="p"
              variant="body-medium"
              weight="bold"
              :label="'Campaign ID :'"
            />

            <shared-typography
              tag="p"
              variant="body-medium"
              :label="useGetOvervew.item.value.uid"
              class="col-span-3 xl:col-span-4"
            />
          </div>
          <div class="flex gap-x-2">
            <shared-typography
              tag="p"
              variant="body-medium"
              weight="bold"
              :label="'email :'"
            />

            <shared-typography
              tag="p"
              variant="body-medium"
              :label="useGetOvervew.item.value.email"
              class="col-span-3 xl:col-span-4"
            />
          </div>
          <div class="flex gap-x-2">
            <shared-typography
              tag="p"
              variant="body-medium"
              weight="bold"
              :label="'delivery at :'"
            />

            <shared-typography
              tag="p"
              variant="body-medium"
              :label="dateAsFormat(useGetOvervew.item.value.delivery_at)"
              class="col-span-3 xl:col-span-4"
            />
          </div>
          <div class="flex gap-x-2">
            <shared-typography
              tag="p"
              variant="body-medium"
              weight="bold"
              :label="'Campaign type :'"
            />
            <div class="max-h-[33px]">
              <SharedTagsProcessingTag
                v-if="useGetOvervew.item.value.upload_type == 'NORMAL'"
                :icon="false"
                :text="'Normal'"
              />
              <SharedTagsPendingTag
                v-else-if="useGetOvervew.item.value.upload_type == 'FILE'"
                :icon="false"
                :text="'File'"
              />
            </div>
          </div>
          <div class="flex gap-x-2">
            <shared-typography
              tag="p"
              variant="body-medium"
              weight="bold"
              :label="'status :'"
            />
            <div class="max-h-[33px]">
              <SharedTagsProcessingTag
                v-if="
                  handleStatus(useGetOvervew.item.value.status) == 'Sending'
                "
                :icon="false"
                :text="'Sending'"
              />
              <SharedTagsSuccessTag
                v-else-if="
                  handleStatus(useGetOvervew.item.value.status) == 'Success'
                "
                :icon="false"
                :text="'Success'"
              />
              <SharedTagsDangerTag
                v-else-if="
                  handleStatus(useGetOvervew.item.value.status) == 'Failed'
                "
                :icon="false"
                :text="'Failed'"
              />
              <SharedTagsPendingTag
                v-else-if="
                  handleStatus(useGetOvervew.item.value.status) == 'Schedule'
                "
                :icon="false"
                :text="'Schedule'"
              />
            </div>
          </div>
        </div>
      </SharedPanel>

      <!-- Success SMS -->
      <SharedPanel class="flex justify-between space-y-2">
        <div>
          <shared-typography
            tag="h1"
            variant="headline-6"
            weight="semibold"
            :label="'Success SMS'"
          />
          <div class="mt-5">
            <shared-typography
              tag="p"
              variant="headline-6"
              weight="normal"
              class="!text-[60px]/[50px]"
              :label="`${useGetOvervew.item.value.percent_success}`"
            />`
          </div>
        </div>
        <div class="relative w-[100px] h-[175px]">
          <div class="absolute top-[-46px] left-[-140px]">
            <SharedChartsRadial
              :percentage="useGetOvervew.item.value.percent_success"
            />
          </div>
        </div>
      </SharedPanel>
    </div>
    <div class="flex flex-col gap-2 md:col-span-4 lg:col-span-2 xl:col-span-5">
      <!-- Recipient -->
      <SharedPanel class="flex flex-col space-y-2">
        <shared-typography
          tag="h1"
          variant="headline-6"
          weight="semibold"
          :label="'Recipient'"
        />
        <div class="flex items-end gap-x-1">
          <shared-typography
            tag="p"
            variant="body-extra-medium"
            weight="normal"
            class="!text-[40px]/[40px]"
            :label="`${useGetOvervew.item.value.cache.contact_count}`"
          />
          <shared-typography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="'Contact count'"
          />
        </div>
        <div class="flex justify-end">
          <ReportsCampaignsDialogSMSDetails @status="(s:any)=> loadingSMS = s">
            <SharedButton
              variants="outline"
              class="max-w-[150px]"
              :loading="loadingSMS == 'loading'"
            >
              <div class="flex gap-2 items-center">
                <el-icon><DataBoard /></el-icon>
                <SharedTypography
                  label="SMS Details"
                  weight="medium"
                  tag="p"
                  variant="body-small"
                />
              </div>
            </SharedButton>
          </ReportsCampaignsDialogSMSDetails>
        </div>
      </SharedPanel>

      <!-- Failed SMS -->
      <SharedPanel
        class="relative flex flex-col justify-between h-[450px] md:h-[345px]"
      >
        <shared-typography
          tag="h1"
          variant="headline-6"
          weight="semibold"
          :label="'Failed SMS'"
        />
        <div class="2xl:pt-5">
          <SharedCashback
            :uid="slug"
            :status="!useGetOvervew.item.value.cashback_at"
          />
        </div>

        <div class="absolute top-[90px] right-0 left-0">
          <shared-charts-donut
            :series="[
              useGetOvervew.item.value.cache.dr_fail_count,
              useGetOvervew.item.value.cache.dr_blocklist_count,
              useGetOvervew.item.value.cache.dr_expired_count,
              useGetOvervew.item.value.cache.dr_invalid_msn_count,
              useGetOvervew.item.value.cache.delivered_count -
                (useGetOvervew.item.value.cache.dr_delivered_count +
                  useGetOvervew.item.value.cache.dr_blocklist_count +
                  useGetOvervew.item.value.cache.dr_expired_count +
                  useGetOvervew.item.value.cache.dr_fail_count +
                  useGetOvervew.item.value.cache.dr_invalid_msn_count),
            ]"
            :labels="[
              `Total Failed : ${useGetOvervew.item.value.cache.dr_fail_count}`,
              `Total Blocked : ${useGetOvervew.item.value.cache.dr_blocklist_count}`,
              `Total Expired : ${useGetOvervew.item.value.cache.dr_expired_count}`,
              `Total Invalid SMS : ${useGetOvervew.item.value.cache.dr_invalid_msn_count}`,
              `Total Waiting DR : ${
                useGetOvervew.item.value.cache.delivered_count -
                (useGetOvervew.item.value.cache.dr_delivered_count +
                  useGetOvervew.item.value.cache.dr_blocklist_count +
                  useGetOvervew.item.value.cache.dr_expired_count +
                  useGetOvervew.item.value.cache.dr_fail_count +
                  useGetOvervew.item.value.cache.dr_invalid_msn_count)
              }`,
            ]"
            :colors="['#D92D20', '#DC6803', '#F79009', '#FEC84B', '#FEDF89']"
          />
        </div>
      </SharedPanel>
    </div>
  </div>

  <!-- Remark -->
  <SharedPanel class="flex flex-col row-span-2 space-y-2 mt-2">
    <shared-typography
      tag="h1"
      variant="headline-6"
      weight="semibold"
      :label="'Remark'"
    />
    <div class="bg-secondary-150 rounded-lg">
      <div class="p-4">
        <shared-typography
          tag="span"
          variant="body-small"
          weight="medium"
          :label="'To be eligible for credit refund, it must be credits that have been sent to your customers but were blocked or failed to reach your customers via SMS2Fly. Only SMS2Fly will process the refund for these credits. Refunds for cases not meeting these conditions will not be possible. If you have any inquiries, please contact Support administrators 24/7. Credit refunds can be claimed within 30 days after the campaign is sent out. If this deadline is exceeded, credits cannot be refunded.'"
          class="text-gray-600"
        />
      </div>
      <div
        class="border-t border-secondary-350 dark:border-secondary-750 px-6 mx-4"
      >
        <ul class="list-disc mt-2 pb-2">
          <li class="mb-2">
            <shared-typography
              tag="span"
              variant="body-extra-small"
              weight="medium"
              :label="'You will be able to receive credit refunds after the completion of the campaign delivery process for 2 hours.'"
              class="text-gray-600"
            />
          </li>
          <li class="mb-2">
            <shared-typography
              tag="span"
              variant="body-extra-small"
              weight="medium"
              :label="'You can only request a credit refund once per campaign.'"
              class="text-gray-600"
            />
          </li>
          <li class="mb-2">
            <shared-typography
              tag="span"
              variant="body-extra-small"
              weight="medium"
              :label="'The amount of credit refunded will remain constant within 24 hours. This is because in cases where the destination number is turned off or has no signal, causing the network service provider to resend the message again within 12-24 hours. This may result in additional credit refunds later on.'"
              class="text-gray-600"
            />
          </li>
        </ul>
      </div>
    </div>
  </SharedPanel>
</template>
<script setup lang="ts">
import useGetOvervewComposable from "~/composables/report/use.overview.composable";
import { DataBoard } from "@element-plus/icons-vue";

const route = useRoute();
import { dateAsFormat } from "~/helpers/time";

const slug = route.params.slug as string;
const loadingSMS = ref<"pending" | "loading" | "completed">("pending");
const useGetOvervew = useGetOvervewComposable();
useGetOvervew.uid.value = slug;
await useGetOvervew.getData();

const sending = ["NEW", "PROCESSING", "QUEUED", "SENDING"];
const failed = ["PAUSED", "FAILED", "CANCELLED"];

const handleStatus = (status: string) => {
  if (sending.includes(status)) {
    return "Sending";
  } else if (status === "DELIVERED") {
    return "Success";
  } else if (failed.includes(status)) {
    return "Failed";
  } else {
    return "Schedule";
  }
};
</script>
