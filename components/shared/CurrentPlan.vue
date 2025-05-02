<template>
  <div>
    <div class="bg-white rounded-lg py-6 space-y-8">
        <SharedTypography tag="h1" variant="headline-1" weight="medium" label="Current Plan" />
        <hr />
        <div v-if="currentPlan?.uid">
          <div class="grid md:grid-cols-2 space-y-2">
            <div class="col-span-2">
              <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
                :label="'Your Current Plan Has Started'" />
            </div>
            <div class="hidden md:block" />
            <div class="col-span-2 md:col-span-1">
              <div class="flex justify-between">
                <SharedTypography tag="p" variant="body-medium" class="text-secondary-700" :label="'Credits'" />
                <div>
                  <SharedTypography tag="span" variant="body-medium" class="text-primary-300"
                    :label="formatNumberWithCommas(currentPlan.credit_current)" />
                  <SharedTypography tag="span" variant="body-medium" class="text-primary-300" :label="'/'" />
                  <SharedTypography 
                    tag="span" 
                    variant="body-medium" 
                    class="text-primary-300"
                    :label="formatNumberWithCommas(currentPlan.credit_max)" 
                  />
                </div>

              </div>
              <el-progress :text-inside="true" :stroke-width="18" :percentage="currentPlan.credit_percent" />
            </div>
            <div class="col-span-2">
              <SharedTypography tag="p" variant="body-medium" weight="medium"
                :label="`Active Since ${dayjs(currentPlan.created_at).format('MMM D, YYYY h:mm A')}`" />
            </div>
            <div class="col-span-2">
              <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
                :label="'We will send notification upon subscription expiration'" />
            </div>
            <ElButton 
              @click="handlePaymentVerify" 
              :class="`w-full col-span-2 md:col-span-1 md:w-[300px] !text-white 
                ${currentPlanStatuses[currentPlan.status as CurrentPlanStatusKey].style}
              `"
            >
              <SharedTypography tag="p" variant="body-medium" :label="currentPlan.status" />
            </ElButton>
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
import { formatNumberWithCommas } from '~/helpers/number';
import OrderDetailDialogContent from '../order/OrderDetailDialogContent.vue';
import useOrderComposable from '~/composables/order/use.order.composable';
import dayjs from "dayjs";
import type { CurrentPlanRedeemDTO } from '~/types/dto/plan-redeem/plan-redeem.dto';

interface Props {
  currentPlan: CurrentPlanRedeemDTO | null
}

const { currentPlan } = defineProps<Props>()

const router = useRouter()
const useDialog = useDialogStore()
const useOrder = useOrderComposable()
const {isDialogOpen, header, body, width} = storeToRefs(useDialog)
type CurrentPlanStatusKey = 'NEW' | 'PENDING' | 'ACTIVE' | 'ENDED' | 'RENEW';

const currentPlanStatuses: Record<CurrentPlanStatusKey, { label: string; style: string }> = {
  NEW: { label: 'New', style: '!bg-info/70 !border-info' }, 
  PENDING: { label: 'Pending', style: '!bg-pending/70 !border-pending' },
  ACTIVE: { label: 'Active', style: '!bg-success/70 !border-success' }, 
  ENDED: { label: 'Ended', style: '!bg-error/70 !border-error' },
  RENEW: { label: 'Renew', style: '!bg-purple-600/70 !border-purple-600' }
};

const handlePaymentVerify = async () => {
  if(currentPlan?.status.toLocaleLowerCase() !== 'pending'){
    width.value = '800px'
    header.value.title = 'Order'
    header.value.color = 'info'
    header.value.icon = Document

    body.value = OrderDetailDialogContent
    useOrder.uid.value = currentPlan?.invoice_uid as string
    isDialogOpen.value = true
    return
  }

  router.push(`/subscriptions`);
};
</script>

<style scoped></style>
