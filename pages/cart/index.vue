<template>
  <SharedPanel>
    <div class="grid lg:grid-cols-5">
      <div>
        <CartSelectedPlan :plan="plan!" :subTotal="plan?.current_price || 0" :vat="calculatedVAT.toFixed(2)"
          :grandTotal="calculatedTotal.toFixed(2)" />
      </div>

      <div class="lg:col-span-4">
        <OrderDetailForm />
      </div>
    </div>
  </SharedPanel>
</template>

<script setup lang="ts">
import OrderDetailForm from '~/components/order/OrderDetailForm.vue';
import usePlanComposable from '~/composables/plan/use.plan.composable';
import { useWebConfigComposable } from '~/composables/web-config/use.web.config.composable';
import type { PlanDTO } from '~/types/dto/plan/plan.dto';

const route = useRoute()
const router = useRouter()
const { plans, getPlans, query } = usePlanComposable()
const { config } = await useWebConfigComposable()
const loaderStore = useLoaderStore()
const { loading } = storeToRefs(loaderStore)

const planUid = route.query['plan-uid'];
const plan = computed<PlanDTO | undefined>(() => (plans || []).value.find((plan) => plan.uid === planUid));

const calculatedVAT = computed(() => {
  if (!plan) { return 0 }
  const vat = config.vat.value * (plan.value?.current_price ?? 0)
  return vat
})

const calculatedTotal = computed(() => {
  if (!plan) { return 0 }
  const total = calculatedVAT.value + Number(plan.value?.current_price ?? 0)
  return total
})

const localePath = useLocalePath();

loading.value = true
query.value.limit = 0
query.value.sort = 'asc'
query.value.page = 1
query.value.order = 'custom_order'
await getPlans()
loading.value = false

watch(() => route, () => {
  if (!planUid) {
    router.push(localePath('/subscriptions'))
  }
}, { deep: true, immediate: true })

</script>
