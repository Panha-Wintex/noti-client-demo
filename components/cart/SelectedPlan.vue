<template>
  <div class="space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <SharedTypography tag="p" variant="body-extra-medium" weight="medium" label="Select Plan" />
          <SharedTypography tag="p" variant="body-small" label="Manage your personal information"
            class="line-clamp-1" />
        </div>
        <div @click="handleDeleteClick" class="cursor-pointer">
          <IconsTrash class="w-[22px] h-[22px]" />
        </div>
      </div>

      <SubscriptionsPlanCard v-if="plan" :plan="plan" :buy-button-visible="false" />

      <div class="bg-secondary-150 rounded-lg p-5 space-y-2">
        <div class="flex justify-between">
          <SharedTypography tag="p" variant="body-small" label="Sub Total" />
          <SharedTypography tag="p" variant="body-small" :label="`${plan?.current_price || 0}`" />
        </div>
        <div class="flex justify-between">
          <SharedTypography tag="p" variant="body-small" :label="`VAT ${VATPercentage}%`" />
          <SharedTypography tag="p" variant="body-small" :label="`${calculatedVAT(VATPercentage)}`" />
        </div>
        <div
          class="border-[1px] border-primary-300 bg-white rounded-lg flex justify-center items-center w-full !h-[52px]">
          <SharedTypography tag="p" variant="body-medium" weight="medium" :label="`Total ${calculatedTotal()} Riels`"
            class="text-primary-300" />
        </div>
      </div>

      <div class="space-y-2 border-t-[1px] pt-3">
        <div class="flex justify-between items-center">
          <SharedTypography tag="p" weight="medium" variant="body-small"
          :label="`Remarks`"
          class="text-primary-300" />
          <div>
            <IconsInfo/>
          </div>
        </div>
        <SharedTypography tag="p" variant="body-small"
          :label="`The company will send the tax invoice to the address specified during the order process. This will only be done after receiving the withholding tax certificate, a copy of the company certificate, and a VAT registration certificate (Por.Por.20).`"
          class="text-secondary-600" />
        <SharedTypography tag="p" variant="body-small"
          :label="`Please send the documents to: Accounting Department `" class="text-secondary-600" />
      </div>
    </div>
</template>

<script setup lang="ts">
import { decimal } from '~/helpers/number';
import type { PlanDTO } from '~/types/dto/plan/plan.dto';

interface Props {
  plan: PlanDTO
}
const { plan } = defineProps<Props>()
const router = useRouter()

const VATPercentage = 7
const handleDeleteClick = () => {
  router.push('/subscriptions')
}

const calculatedVAT = (percentage: number) => {
  if (!plan) { return 0 }
  return Number(((percentage / 100) * plan.current_price).toFixed(2))
}

const calculatedTotal = () => {
  if (!plan) { return 0 }
  const total = plan.current_price + calculatedVAT(7)
  return total
}
</script>