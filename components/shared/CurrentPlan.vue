<template>
  <div>
    <div class="bg-white rounded-lg py-6 space-y-8">
      <SharedTypography
        tag="h1"
        variant="headline-1"
        weight="medium"
        :label="$t('home.current_plan')"
      />
      <hr />
      <div v-if="currentPlan?.uid">
        <div class="grid md:grid-cols-2 space-y-2">
          <div class="col-span-2">
            <SharedTypography
              tag="p"
              variant="body-medium"
              class="text-secondary-700"
              :label="$t('your_current_plan_has_started')"
            />
          </div>
          <div class="hidden md:block" />
          <div class="col-span-2 md:col-span-1">
            <div class="flex justify-between">
              <SharedTypography
                tag="p"
                variant="body-medium"
                class="text-secondary-700"
                :label="$t('credit')"
              />
              <div>
                <SharedTypography
                  tag="span"
                  variant="body-medium"
                  class="text-primary-400"
                  :label="formatNumberWithCommas(currentPlan.credit_current)"
                />
                <SharedTypography
                  tag="span"
                  variant="body-medium"
                  class="text-primary-400"
                  :label="'/'"
                />
                <SharedTypography
                  tag="span"
                  variant="body-medium"
                  class="text-primary-400"
                  :label="formatNumberWithCommas(currentPlan.credit_max)"
                />
              </div>
            </div>
            <el-progress
              :text-inside="true"
              :stroke-width="18"
              :percentage="currentPlan.credit_percent"
            />
          </div>
          <div class="col-span-2">
            <SharedTypography
              tag="p"
              variant="body-medium"
              weight="medium"
              :label="
                $t('active_since') +
                ' ' +
                `${dayjs(currentPlan.created_at).format('MMM D, YYYY h:mm A')}`
              "
            />
          </div>
          <div class="col-span-2">
            <SharedTypography
              tag="p"
              variant="body-medium"
              class="text-secondary-700"
              :label="
                $t('we_will_send_notification_upon_subscription_expiration')
              "
            />
          </div>
          <ElButton
            @click="handlePaymentVerify"
            :class="`w-full col-span-2 md:col-span-1 md:w-[300px] !text-white 
                ${currentPlanStatuses[$t(currentPlan.status) as CurrentPlanStatusKey].style}
              `"
          >
            <SharedTypography
              tag="p"
              variant="body-medium"
              :label="$t(currentPlan.status)"
            />
          </ElButton>
        </div>
      </div>
      <div v-else class="flex flex-col items-center justify-center">
        <img src="/images/error-plan.png" alt="error plan" />
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="$t('home.you_don`t_have_any_plan_yet')"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatNumberWithCommas } from "~/helpers/number";
import OrderDetailDialogContent from "../order/OrderDetailContent.vue";
import useOrderComposable from "~/composables/order/use.order.composable";
import dayjs from "dayjs";
import type { CurrentPlanRedeemDTO } from "~/types/dto/plan-redeem/plan-redeem.dto";

interface Props {
  currentPlan: CurrentPlanRedeemDTO | null;
}

const { currentPlan } = defineProps<Props>();

const router = useRouter();
const useDialog = useDialogStore();
const useOrder = useOrderComposable();
const { isDialogOpen, header, body, width } = storeToRefs(useDialog);
type CurrentPlanStatusKey = "NEW" | "PENDING" | "ACTIVE" | "ENDED" | "RENEW";

const currentPlanStatuses: Record<
  CurrentPlanStatusKey,
  { label: string; style: string }
> = {
  NEW: { label: "data_status.new", style: "!bg-info/70 !border-info" },
  PENDING: {
    label: "data_status.pending",
    style: "!bg-pending/70 !border-pending",
  },
  ACTIVE: {
    label: "data_status.active",
    style: "!bg-success/70 !border-success",
  },
  ENDED: { label: "data_status.ended", style: "!bg-error/70 !border-error" },
  RENEW: {
    label: "data_status.renew",
    style: "!bg-purple-600/70 !border-purple-600",
  },
};
const localePath = useLocalePath();
const handlePaymentVerify = async () => {
  if (currentPlan?.status === "ENDED") {
    return router.push(localePath("/subscriptions"));
  }

  router.push(localePath(`/order/${currentPlan?.invoice_uid}`));
};
</script>

<style scoped></style>
