<template>
  <div class="bg-secondary-150 rounded-xl p-5">
    <SharedTypography
      tag="h4"
      variant="headline-4"
      weight="medium"
      :label="plan.name"
    />

    <div class="space-x-2">
      <SharedTypography
      tag="span"
      variant="headline-2"
      weight="semibold"
      :label="String(plan.options.per_unit_price)"
    />

    <SharedTypography
      tag="span"
      variant="body-extra-medium"
      label="Riel / SMS"
      class="text-secondary-600"
    />
    </div>

    <div class="pt-2 pb-8 space-y-3">
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          :label="`${formatNumberWithCommas(plan.current_price)} riel`"
        />
      </div>
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          :label="`Credit Balance ${formatNumberWithCommas(plan.options.sms_max)}`"
        />
      </div>
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          :label="`Maximum sender ${plan.options.maximum_sender}`"
        />
      </div>
    </div>

    <div>
      <ElButton class="!w-full !h-[52px] !bg-primary-300 !text-white">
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
  plan: PlanDTO
}

const props = defineProps<Props>()

</script>

<style scoped>

</style>