<template>
  <div class="space-y-2">
    <!-- <ElButton
      type="primary"
      class="!bg-primary-400 !h-10"
      @click="handleUpgradeClick"
    >
      <div class="flex gap-1 items-center">
        <ShoppingCart class="w-5 h-5" />
        <shared-typography
          tag="p"
          weight="medium"
          variant="body-small"
          class="text-white"
          :label="$t('upgrade_package')"
        />
      </div>
    </ElButton> -->

    <div>
      <SharedCurrentPlan :current-plan="currentPlan" />
    </div>

    <div v-if="currentPlan">
      <SharedTypography
        tag="h1"
        variant="headline-1"
        weight="medium"
        :label="$t('details')"
      />
      <hr class="my-8" />
      <div class="grid grid-cols-2 border border-secondary-200 rounded-lg">
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('plan') }}
        </div>
        <div class="text-center py-4 border-b">
          {{ currentPlan?.plan_name }}
        </div>
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('amount') }}
        </div>
        <div class="text-center py-4 border-b">
          {{ formatNumberWithCommas(currentPlan?.credit_current as number) }}
        </div>
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('unit_sms') }}
        </div>
        <div class="text-center py-4 border-b">
          {{ formatNumberWithCommas(currentPlan?.plan?.options?.sms_max || 0) }}
        </div>
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('create_own_sending_server') }}
        </div>
        <div class="text-center py-4 border-b flex justify-center">
          <IconsGreenCheck
            v-if="currentPlan?.plan?.options?.create_sending_server"
          />
          <IconsNo v-else class="text-error" />
        </div>
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('create_subordinate_account') }}
        </div>
        <div class="text-center py-4 border-b flex justify-center">
          <IconsGreenCheck
            v-if="currentPlan?.plan?.options?.create_sub_account"
          />
          <IconsNo v-else class="text-error" />
        </div>
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('confirm_sender_name_account') }}
        </div>
        <div class="text-center flex justify-center py-4 border-b">
          <IconsGreenCheck />
        </div>
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('api_access') }}
        </div>
        <div class="text-center py-4 border-b flex justify-center">
          <IconsGreenCheck
            v-if="currentPlan?.plan?.options?.create_sub_account"
          />
          <IconsNo v-else class="text-error" />
        </div>
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('max_activate_sender') }}
        </div>
        <div class="text-center py-4 border-b">
          {{
            formatNumberWithCommas(
              currentPlan?.plan?.options?.maximum_sender || 0
            )
          }}
        </div>
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('max_contact_groups') }}
        </div>
        <div class="text-center py-4 border-b">
          {{ currentPlan?.plan?.options?.maximum_contact_group || $t('unlimited') }}
        </div>
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('max_contacts') }}
        </div>
        <div class="text-center py-4 border-b">
          {{ currentPlan?.plan?.options?.maximum_contact || $t('unlimited') }}
        </div>
        <div class="bg-secondary-150 text-center py-4 border-r border-b">
          {{ $t('price_per_sms') }}
        </div>
        <div class="text-center py-4">
          {{
            formatNumberWithCommas(
              currentPlan?.plan?.options.per_unit_price as number
            )
          }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// import ShoppingCart from "~/components/icons/ShoppingCart.vue";
import usePlanRedeemComposable from "~/composables/plan-redeem/use.plan-redeem.composable";
import { formatNumberWithCommas } from "~/helpers/number";
// const localePath = useLocalePath();
// const router = useRouter();
const { getCurrentPlanRedeem, currentPlan } = usePlanRedeemComposable();

// const handleUpgradeClick = () => {
//   router.push(localePath("/subscriptions"));
// };

await getCurrentPlanRedeem();

</script>
