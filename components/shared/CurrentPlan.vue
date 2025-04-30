<template>
  <div>
    <div class="bg-white rounded-lg py-6 space-y-8">
      <SharedTypography
        tag="h1"
        variant="headline-1"
        weight="medium"
        label="Current Plan"
      />
      <hr />
      <div v-if="currentPlan?.uid">
        <div class="grid md:grid-cols-2 space-y-2">
          <div class="col-span-2">
            <SharedTypography
              tag="p"
              variant="body-medium"
              class="text-secondary-700"
              :label="'Your Current Plan Has Started'"
            />
          </div>
          <div class="hidden md:block" />
          <div class="col-span-2 md:col-span-1">
            <div class="flex justify-between">
              <SharedTypography
                tag="p"
                variant="body-medium"
                class="text-secondary-700"
                :label="'Credits'"
              />
              <div>
                <SharedTypography
                  tag="span"
                  variant="body-medium"
                  class="text-primary-300"
                  :label="formatNumberWithCommas(currentPlan.credit_current)"
                />
                <SharedTypography
                  tag="span"
                  variant="body-medium"
                  class="text-primary-300"
                  :label="'/'"
                />
                <SharedTypography
                  tag="span"
                  variant="body-medium"
                  class="text-primary-300"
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
            <!-- <SharedTypography
              tag="p"
              variant="body-medium"
              weight="medium"
              :label="`Active Since ${format(
                currentPlan.created_at,
                'MMM do, yyyy h:mm a'
              )}`"
            /> -->
          </div>
          <div class="col-span-2">
            <SharedTypography
              tag="p"
              variant="body-medium"
              class="text-secondary-700"
              :label="'We will send notification upon subscription expiration'"
            />
          </div>
          <ElButton
            @click="handlePaymentVerify"
            class="!bg-warning w-full col-span-2 md:col-span-1 md:w-[300px]"
          >
            <SharedTypography
              tag="p"
              variant="body-medium"
              class="text-white"
              :label="'VERIFY PAYMENT'"
            />
          </ElButton>
        </div>
      </div>
      <div v-else class="flex flex-col items-center justify-center">
        <img src="/images/error-plan.png" alt="error plan" />
        <SharedTypography
          tag="p"
          variant="body-medium"
          label="You don't have any plan yet."
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// import { format } from 'date-fns';
import usePlanRedeemComposable from "~/composables/plan-redeem/use.plan-redeem.composable";
import { formatNumberWithCommas } from "~/helpers/number";
import OrderDetailDialogContent from "../order/OrderDetailDialogContent.vue";
import useOrderComposable from "~/composables/order/use.order.composable";

const router = useRouter();
const { getCurrentPlanRedeem, currentPlan } = usePlanRedeemComposable();
await getCurrentPlanRedeem();
const useDialog = useDialogStore();
const useAlertDialog = useAlertDialogStore();
const useOrder = useOrderComposable();
const { isDialogOpen, header, body, width } = storeToRefs(useDialog);

const handlePaymentVerify = async () => {
  if (currentPlan.value?.status.toLocaleLowerCase() !== "pending") {
    width.value = "800px";
    header.value.title = "Order";
    header.value.color = "info";
    header.value.icon = Document;

    body.value = OrderDetailDialogContent;
    useOrder.uid.value = currentPlan.value?.invoice_uid as string;
    isDialogOpen.value = true;
    return;
  }

  router.push(`/subscriptions`);
};
</script>

<style scoped></style>
