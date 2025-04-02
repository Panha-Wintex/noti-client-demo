<template>
  <div class="grid lg:grid-cols-5">
    <div>
      <CartSelectedPlan 
        :plan="plan!"
      />
    </div>

    <div class="lg:col-span-4">
      <CartOrderDetialsForm/>
    </div>
  </div>
</template>

<script setup lang="ts">
import usePlanComposable from '~/composables/plan/use.plan.composable';
import type { PlanDTO } from '~/types/dto/plan/plan.dto';

const route = useRoute()
const { plans, getPlans } = usePlanComposable()

await getPlans()

const VATPercentage = 7
const planUid = route.query['plan-uid'];
const plan: PlanDTO | undefined = plans.value.find((plan) => plan.uid === planUid);

const calculatedVAT = (percentage: number) => {
  if (!plan) { return 0 }
  return (percentage / 100) * plan.current_price
}

const calculatedTotal = () => {
  if (!plan) { return 0 }
  return plan.current_price + calculatedVAT(VATPercentage)
}

</script>
