<template>
  <div class="space-y-3">
    <div class="flex items-center justify-between">
      <div>
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          weight="medium"
          :label="t('selected_plan')"
        />
        <SharedTypography
          tag="p"
          variant="body-small"
          :label="t('manage_your_personal_information')"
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
        <SharedTypography
          tag="p"
          variant="body-small"
          :label="t('sub_total')"
        />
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
          :label="$t('vat')+ ' ' + `${config.vat.display}`"
        />
        <SharedTypography tag="p" variant="body-small" :label="`${vat}`" />
      </div>
      <div
        class="border-[1px] border-primary-300 bg-white rounded-lg flex justify-center items-center !h-[52px]"
      >
        <SharedTypography
          tag="p"
          variant="body-medium"
          weight="medium"
          :label="`${$t('sms.total')} ${applyCurrencyFormat(plan?.currency.format as string, grandTotal as number)}`"
          class="text-primary-300"
        />
      </div>
    </div>

    <div class="space-y-2 border-t-[1px] pt-3">
      <div class="flex justify-between items-center">
        <SharedTypography
          tag="p"
          weight="medium"
          variant="body-small"
          :label="t('remarks')"
          class="text-primary-300"
        />
        <div>
          <IconsInfo />
        </div>
      </div>
      <SharedTypography
        tag="p"
        variant="body-small"
        :label="t('remarks_description')"
        class="text-secondary-600"
      />
      <SharedTypography
        tag="p"
        variant="body-small"
        :label="t('please_send_the_documents_to')"
        class="text-secondary-600"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWebConfigComposable } from "~/composables/web-config/use.web.config.composable";
import { applyCurrencyFormat } from "~/helpers/currency";
import type { PlanDTO } from "~/types/dto/plan/plan.dto";

interface Props {
  plan: PlanDTO;
  subTotal: number | string;
  vat: number | string;
  grandTotal: number | string;
}

const { plan } = defineProps<Props>();
const { config } = await useWebConfigComposable()

const { t } = useI18n();
</script>
