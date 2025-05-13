<template>
  <div class="space-y-3">
    <div class="flex items-center justify-between">
      <div>
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          weight="medium"
          label="Selected Plan"
        />
        <SharedTypography
          tag="p"
          variant="body-small"
          label="Manage your personal information"
          class="line-clamp-1"
        />
      </div>
    </div>

    <SubscriptionsPlanCard
      v-if="plan"
      :plan="plan"
      :buy-button-visible="false"
    />

    <div class="bg-secondary-150 rounded-lg p-5 space-y-2">
      <div class="flex justify-between">
        <SharedTypography tag="p" variant="body-small" label="Sub Total" />
        <SharedTypography
          tag="p"
          variant="body-small"
          :label="`${subTotal || 0}`"
        />
      </div>
      <div class="flex justify-between">
        <SharedTypography
          tag="p"
          variant="body-small"
          :label="`VAT ${config.vat.display}`"
        />
        <SharedTypography tag="p" variant="body-small" :label="`${vat}`" />
      </div>
      <div
        class="border-[1px] border-primary-400 bg-white rounded-lg flex justify-center items-center !h-[52px]"
      >
        <SharedTypography
          tag="p"
          variant="body-medium"
          weight="medium"
          :label="`Total ${applyCurrencyFormat(plan?.currency.format as string, grandTotal as number)}`"
          class="text-primary-400"
        />
      </div>
    </div>

    <div class="space-y-2 border-t-[1px] pt-3">
      <div class="flex justify-between items-center">
        <SharedTypography
          tag="p"
          weight="medium"
          variant="body-small"
          :label="`Remarks`"
          class="text-primary-400"
        />
        <div>
          <IconsInfo />
        </div>
      </div>
      <SharedTypography
        tag="p"
        variant="body-small"
        :label="`The company will send the tax invoice to the address specified during the order process. This will only be done after receiving the withholding tax certificate, a copy of the company certificate, and a VAT registration certificate (Por.Por.20).`"
        class="text-secondary-600"
      />
      <SharedTypography
        tag="p"
        variant="body-small"
        :label="`Please send the documents to: Accounting Department `"
        class="text-secondary-600"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { applyCurrencyFormat } from "~/helpers/currency";
import type { PlanDTO } from "~/types/dto/plan/plan.dto";

interface Props {
  plan: PlanDTO;
  subTotal: number | string;
  vat: number | string;
  grandTotal: number | string;
}

const runTimeConfig = useRuntimeConfig();
const { plan } = defineProps<Props>();
const { config } = useConfigStore();
</script>
