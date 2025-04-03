<template>
  <div class="bg-secondary-150 rounded-xl p-5 flex flex-col">
    <SharedTypography
      tag="h6"
      variant="headline-6"
      weight="medium"
      :label="plan!.name"
    />

    <div class="space-x-2">
      <SharedTypography
      tag="span"
      variant="headline-2"
      weight="semibold"
      :label="String(plan!.options.per_unit_price)"
    />

    <SharedTypography
      tag="span"
      variant="body-extra-medium"
      :label="`${runTimeConfig.public.currencyUnit} / SMS`"
      class="text-secondary-600"
    />
    </div>

    <div class="pt-2 space-y-3 flex-grow">
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="`${formatNumberWithCommas(plan!.current_price)} ${runTimeConfig.public.currencyUnit}`"
        />
      </div>
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="`Credit Balance ${formatNumberWithCommas(plan!.options.sms_max)}`"
        />
      </div>
      <div v-if="plan!.options.expired_in && plan?.options.expired_in_unit" class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="`Expired in ${plan!.options.expired_in} ${plan?.options.expired_in_unit}`"
        />
      </div>
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          :label="`Maximum sender ${plan!.options.maximum_sender}`"
        />
      </div>
    </div>

    <div v-if="buyButtonVisible" class="mt-auto pt-6">
      <ElButton 
        class="!w-full !h-[52px] !bg-primary-300 !text-white"
        @click="handleBuyPackageClick"
      >
        <SharedTypography
          tag="p"
          variant="body-medium"
          weight="medium"
          label="Buy Package"
        />
      </ElButton>
    </div>

  </div>
</template>

<script setup lang="ts">
import { formatNumberWithCommas } from '~/helpers/number';
import type { PlanDTO } from '~/types/dto/plan/plan.dto';

interface Props {
  plan: PlanDTO | null
  buyButtonVisible?: boolean
  
}
const runTimeConfig = useRuntimeConfig()
const props = withDefaults(defineProps<Props>(), {
  plan: null,
  buyButtonVisible: true
});

const router = useRouter()

const handleBuyPackageClick = () => {
  router.push(`/cart?plan-uid=${props?.plan?.uid}`)
}

</script>

<style scoped>

</style>