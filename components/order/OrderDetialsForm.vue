<template>
  <div class="border-t-[1px] mt-6 pt-6 lg:mt-0 lg:pt-0 lg:border-t-0 lg:border-l-[1px] lg:ml-6 lg:pl-6 h-full">
    <div class="flex flex-col lg:flex-row justify-between lg:gap-0 gap-3 ">
      <div>
        <SharedTypography tag="p" variant="body-medium" weight="medium" label="Order Details"/>
        <SharedTypography tag="p" variant="body-small" label="Manage your personal information"/>
      </div>
      <div class="flex justify-start items-end lg:justify-center lg:gap-6 gap-3">
        <ElButton type="primary" class="!h-[40px] !bg-primary-300">
          <div class="flex gap-1 items-center">
            <IconsDocument/>
            <SharedTypography tag="p" variant="body-small" label="Information"/>
          </div>
        </ElButton>

        <div class="pb-3">
          <IconsRightArrow/>
        </div>
        
        <ElButton class="!border-primary-300 !h-[40px]">
          <div class="flex items-center gap-1 ">
            <IconsMoney class="text-primary-300"/>
            <SharedTypography tag="p" variant="body-small" label="Payment" class="text-primary-300"/>
          </div>
        </ElButton>
      </div>
    </div>

    <form>
      <div class="border-b-[1px] pb-4">
        <SharedTypography tag="p" variant="body-medium" weight="medium" label="Information" class="py-4"/>
        <div class="grid lg:grid-cols-2 gap-5">
          <SharedInput readonly :value="profile?.fullname" class="col-span-2" label="First name" placeholder="your first name"/>
          <SharedInput readonly :value="profile?.address.tax_id" label="ID Card No"/>
          <SharedInput readonly :value="profile?.email" label="E-mail" placeholder="sample@email.com"/>
          <SharedPhoneInput readonly :value="profile?.phone" label="Phone Number (Mobile Phone)" placeholder="XXX XXX XXXX"/>
          <SharedInput readonly label="Phone Number (Home/Office)" placeholder="XXX XXX XXXX"/>
        </div>
      </div>
      <div class="border-b-[1px] pb-4">
        <SharedTypography tag="p" variant="body-medium" weight="medium" label="Address" class="py-4"/>
        <div class="grid lg:grid-cols-2 gap-5">
          <div class="lg:col-span-2">
            <SharedInput readonly :value="profile?.address.line_1" label="Address" placeholder="Address"/>
          </div>
          <div class="lg:col-span-2">
            <SharedInput readonly :value="profile?.address.line_2" label="Address (continue)" placeholder="Address"/>
          </div>
          <SharedInput readonly :value="profile?.address.province" label="Province" placeholder="Select Sender"/>
          <SharedInput readonly :value="profile?.address.district" label="District" placeholder="Select Sender"/>
          <SharedInput readonly :value="profile?.address.province" label="City" placeholder="Select Sender"/>
          <SharedInput readonly :value="profile?.address.postal_code" label="Postal Code" placeholder="Select Sender"/>
        </div>
      </div>
      <div class="flex justify-between pt-4">
        <ElButton class="!h-[44px]">
          <SharedTypography tag="p" variant="body-small" label="Cancel"/>
        </ElButton>
        <ElButton type="primary" class="!bg-primary-300 !h-[44px]">
          <div class="flex gap-1 items-center">
            <SharedTypography tag="p" variant="body-small" label="Next"/>
            <IconsLongRightArrow/>
          </div>
        </ElButton>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">

const profileStore = useProfileStore()
const { profile } = storeToRefs(profileStore)

</script>

<style scoped>

</style>