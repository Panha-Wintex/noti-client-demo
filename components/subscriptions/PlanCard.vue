<template>
  <div class="bg-secondary-150 rounded-xl p-5 flex flex-col">
    <SharedTypography
      tag="h6"
      variant="headline-6"
      weight="medium"
      :label="plan!.name"
    />

    <div class="space-x-2 py-1">
      <SharedTypography
        tag="span"
        variant="headline-4"
        weight="semibold"
        :label="formatNumberWithCommas(plan?.current_price as number)"
      />

      <SharedTypography
        tag="span"
        variant="body-extra-medium"
        :label="`${plan?.currency.code}`"
        class="text-secondary-600"
      />
    </div>

    <div class="pt-2 space-y-3 flex-grow">
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck />
        </div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="`${formatNumberWithCommas(plan!.options.sms_max)}` + ' ' + $t('credits')"
        />
      </div>
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck />
        </div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="`${applyCurrencyFormat(plan?.currency.format as string, plan?.options.per_unit_price as number)} ${$t('credit_sms')}` "
        />
      </div>
      <div
        v-if="plan!.options.expired_in && plan?.options.expired_in_unit"
        class="flex items-start gap-3"
      >
        <div>
          <IconsGreenCheck />
        </div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="$t('expired_in') + `${plan!.options.expired_in} ${plan?.options.expired_in_unit}`"
        />
      </div>
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck />
        </div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="$t('valid_1_year')"
        />
      </div>
      <div v-if="plan?.options.maximum_sender" class="flex items-start gap-3">
        <div>
          <IconsGreenCheck />
        </div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="`${
            plan?.options?.maximum_sender
              ? `${plan?.options?.maximum_sender} ` + $t('maximum_sender')
              : $t('unlimited_sender')
          }`"
        />
      </div>
      <div
        v-else-if="plan?.options.maximum_sender == -1"
        class="flex items-start gap-3"
      >
        <div>
          <IconsGreenCheck />
        </div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="$t('unlimited_sender')"
        />
      </div>
    </div>

    <div v-if="buyButtonVisible" class="mt-auto pt-6">
      <ElButton
        class="!w-full !h-[52px] !bg-primary-400 !text-white"
        @click="handleBuyPackageClick"
      >
        <div class="flex gap-2 items-center">
          <IconsShoppingBag class="text-white w-5 h-5" />
          <SharedTypography
            tag="p"
            variant="body-medium"
            weight="medium"
            :label="$t('buy_package')"
          />
        </div>
      </ElButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { applyCurrencyFormat } from "~/helpers/currency";
import { formatNumberWithCommas } from "~/helpers/number";
import type { PlanDTO } from "~/types/dto/plan/plan.dto";

interface Props {
  plan: PlanDTO | null;
  buyButtonVisible?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  plan: null,
  buyButtonVisible: true,
});
const localePath = useLocalePath();
const router = useRouter();

const handleBuyPackageClick = () => {
  router.push(localePath(`/cart?plan-uid=${props?.plan?.uid}`));
};
</script>

<style scoped></style>
