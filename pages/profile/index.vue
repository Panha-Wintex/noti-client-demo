<template>
  <div class="space-y-8">
    <div class="flex items-center justify-between">
      <SharedTypography tag="h1" variant="headline-1" weight="medium" label="Profile" />
      <SharedButton variants="outline" class="!border-secondary-300 !w-auto" @click="handleEditClick">
        <div class="flex items-center gap-2">
          <div class="pb-1">
            <IconsPencil class="text-secondary-700" />
          </div>
          <SharedTypography tag="p" variant="body-small" class="text-secondary-700" label="Edit" />
        </div>
      </SharedButton>
    </div>

    <div class="grid md:grid-cols-2 gap-4">
      <div class="flex gap-3">
        <div class="w-[64px] h-[64px] rounded-full overflow-hidden">
          <img :src="cacheBustedUrl(user.image?.signed_utl as string) || '/images/user.png'" alt="user avatar"
            class="w-full h-full object-contain">
        </div>
        <div class="space-y-2">
          <SharedTypography tag="p" weight="medium" variant="body-medium" :label="user.fullname" />
          <SharedButton variants="outline" class="!border-secondary-300 !w-auto !h-[36px]"
            @click="handlePasswordChangeClick">
            <div class="flex items-center gap-1">
              <IconsLock class="text-secondary-700"/>
              <SharedTypography tag="p" variant="body-small" weight="medium" class="text-secondary-700"
                label="Change Password" />
            </div>
          </SharedButton>
          <SharedTypography tag="p" variant="body-small" class="text-secondary-700" label="Credit Balance" />
          <div class="flex items-center gap-3">
            <IconsCoin />
            <SharedTypography tag="p" weight="medium" variant="body-medium" class="text-primary-300"
              :label="String(user.credit)" />
          </div>
        </div>
      </div>
      <div class="space-y-2">
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`E-mail: ${user?.email || '--'}`" />
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`Mobile No: ${user?.phone || '--'}`" />
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`Member Type: ${user.type || '--'}`" />
      </div>
    </div>

    <hr>

    <div>
      <div class="flex justify-between items-center">
        <SharedTypography tag="h1" variant="headline-1" weight="medium" label="Address" />
        <SharedButton variants="outline" class="!border-secondary-300 !w-auto" @click="handleAddressEditClick">
          <div class="flex items-center gap-2">
            <div class="pb-1">
              <IconsPencil class="text-secondary-700" />
            </div>
            <SharedTypography tag="p" variant="body-small" class="text-secondary-700" label="Edit" />
          </div>
        </SharedButton>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`Company: ${user?.address?.fullname || '--'}`" />
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`Website: ${user?.address?.website || '--'}`" />
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`Tax Number: ${user?.address?.tax_id || '--'}`" />
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`Business: ${user?.address?.business_type || '--'}`" />
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700 col-span-2"
          :label="`Address: ${user?.address?.line_1 || '--'}`" />
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`District: ${user?.address?.district || '--'}`" />
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`Province: ${user?.address?.province || '--'}`" />
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`Post Code: ${user?.address?.postal_code || '--'}`" />
        <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
          :label="`Country: ${user?.address?.country || '--'}`" />
      </div>
    </div>

    <Teleport v-if="mounted" defer to="#bottom-side-content">
      <div class="bg-white rounded-lg py-6 space-y-8 px-5">
        <SharedTypography tag="h1" variant="headline-1" weight="medium" label="Current Plan" />
        <hr />
        <div v-if="currentPlan?.uid">
          <div class="grid md:grid-cols-2 space-y-2">
            <div class="col-span-2">
              <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
                :label="'Your Current Plan Has Started'" />
            </div>
            <div class="hidden md:block" />
            <div class="col-span-2 md:col-span-1">
              <div class="flex justify-between">
                <SharedTypography tag="p" variant="body-medium" class="text-secondary-700" :label="'Credits'" />
                <div>
                  <SharedTypography tag="span" variant="body-medium" class="text-primary-300"
                    :label="formatNumberWithCommas(currentPlan.credit_current)" />
                  <SharedTypography tag="span" variant="body-medium" class="text-primary-300" :label="'/'" />
                  <SharedTypography tag="span" variant="body-medium" class="text-primary-300"
                    :label="formatNumberWithCommas(currentPlan.credit_max)" />
                </div>

              </div>
              <el-progress :text-inside="true" :stroke-width="18" :percentage="currentPlan.credit_percent" />
            </div>
            <div class="col-span-2">
              <SharedTypography tag="p" variant="body-medium" weight="medium"
                :label="`Active Since ${format(currentPlan.created_at, 'MMM do, yyyy h:mm a')}`" />
            </div>
            <div class="col-span-2">
              <SharedTypography tag="p" variant="body-medium" class="text-secondary-700"
                :label="'We will send notification upon subscription expiration'" />
            </div>
            <ElButton class="!bg-warning w-full col-span-2 md:col-span-1 md:w-[300px]">
              <SharedTypography tag="p" variant="body-medium" class="text-white" :label="'VERIFY PAYMENT'" />
            </ElButton>
          </div>
        </div>
        <div v-else class="flex flex-col items-center justify-center ">
          <img src="/images/error-plan.png" alt="error plan" />
          <SharedTypography tag="p" variant="body-medium" label="You don't have any plan yet." />
        </div>

      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { format } from 'date-fns';
import Lock from '~/components/icons/Lock.vue';
import Profile from '~/components/icons/Profile.vue';
import ProfileAddressDialogBody from '~/components/profile/ProfileAddressDialogBody.vue';
import ProfileDialogBody from '~/components/profile/ProfileDialogBody.vue';
import ProfilePasswordDialogBody from '~/components/profile/ProfilePasswordDialogBody.vue';
import usePlanRedeemComposable from '~/composables/plan-redeem/use.plan-redeem.composable';
import useUserComposable from '~/composables/user/use.user.composable';
import { cacheBustedUrl } from '~/helpers/image';
import { formatNumberWithCommas } from '~/helpers/number';

const { user } = useUserComposable()
const dialogStore = useDialogStore()
const { isDialogOpen, header, isEdit, body } = storeToRefs(dialogStore)
const mounted = ref(false);
const { getCurrentPlanRedeem, currentPlan } = usePlanRedeemComposable()

await getCurrentPlanRedeem()

const handlePasswordChangeClick = () => {
  isDialogOpen.value = true
  isEdit.value = true

  header.value.title = 'Change Password'
  header.value.icon = Lock
  header.value.color = 'warning'

  body.value = ProfilePasswordDialogBody
}

const handleEditClick = () => {
  isDialogOpen.value = true
  isEdit.value = true

  header.value.title = 'Edit Profile'
  header.value.icon = Profile
  header.value.color = 'warning'

  body.value = ProfileDialogBody
}

const handleAddressEditClick = () => {
  isDialogOpen.value = true
  isEdit.value = true

  header.value.title = 'Edit Address'
  header.value.icon = Profile
  header.value.color = 'warning'

  body.value = ProfileAddressDialogBody
}

onMounted(async() => {
  mounted.value = true;
}); 

</script>

<style scoped></style>