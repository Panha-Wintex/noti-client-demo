<template>
  <SharedPanel>
    <div>
      <div class="flex justify-between items-center">
        <div>
          <shared-typography
            tag="h4"
            variant="headline-4"
            weight="medium"
            :label="$t('sub.package_plan')"
          />
          <shared-typography
            tag="p"
            variant="body-small"
            :label="$t('sub.find_the_plan_that_fits_your_needs')"
          />
        </div>
        <div>
          <NuxtLink :to="profileMe?.web_config.contact.contact_site" target="_blank">
            <ElButton class="!h-[52px] !border-primary-400 !border-2">
              <div class="flex items-center text-primary-400 gap-2">
                <IconsHeadphones class="text-primary-400" />
                <shared-typography
                  tag="p"
                  variant="body-small"
                  weight="medium"
                  :label="$t('sale_contact')"
                />
              </div>
            </ElButton>
          </NuxtLink>
        </div>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 py-3">
        <SubscriptionsPlanCard
          v-for="plan in plans"
          :key="plan.uid"
          :plan="plan"
        />
        <!-- <SubscriptionsCouponCard /> -->
      </div>
    </div>
  </SharedPanel>
</template>

<script setup lang="ts">
import usePlanComposable from "~/composables/plan/use.plan.composable";

const { plans, getPlans, query } = usePlanComposable();
const { profileMe } = useWebConfigStore()

query.value.limit = 0;
query.value.sort = "asc";
query.value.page = 1;
query.value.order = "custom_order";
await getPlans();

</script>

<style scoped></style>
