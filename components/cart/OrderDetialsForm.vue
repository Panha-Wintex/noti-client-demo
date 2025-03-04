<template>
  <div class="border-t-[1px] mt-6 pt-6 md:mt-0 md:pt-0 md:border-t-0 md:border-l-[1px] md:ml-6 md:pl-6 h-full">
    <div class="flex flex-col md:flex-row justify-between md:gap-0 gap-3 ">
      <div>
        <SharedTypography tag="p" variant="body-medium" weight="medium" label="Order Details"/>
        <SharedTypography tag="p" variant="body-small" label="Manage your personal information"/>
      </div>
      <div class="flex justify-start items-end md:justify-center md:gap-6 gap-3">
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
        <div class="grid md:grid-cols-2 gap-5">
          <SharedInput label="First name" placeholder="your first name"/>
          <SharedInput label="Last name" placeholder="your last name"/>
          <SharedInput label="ID Card No"/>
          <SharedInput label="E-mail" placeholder="sample@email.com"/>
          <SharedPhoneInput label="Phone Number (Mobile Phone)" placeholder="XXX XXX XXXX"/>
          <SharedInput label="Phone Number (Home/Office)" placeholder="XXX XXX XXXX"/>
        </div>
      </div>
      <div class="border-b-[1px] pb-4">
        <SharedTypography tag="p" variant="body-medium" weight="medium" label="Address" class="py-4"/>
        <div class="grid md:grid-cols-2 gap-5">
          <div class="md:col-span-2">
            <SharedInput label="Address" placeholder="Address"/>
          </div>
          <div class="md:col-span-2">
            <SharedInput label="Address (continue)" placeholder="Address"/>
          </div>
          <SharedSelect :items="items" label="Province" placeholder="Select Sender"/>
          <SharedSelect :items="items" label="District" placeholder="Select Sender"/>
          <SharedSelect :items="items" label="City" placeholder="Select Sender"/>
          <SharedSelect :items="items" label="Postal Code" placeholder="Select Sender"/>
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

const items = [
  {
    label: 'Name',
    value: 'name'
  }
]

</script>

<style scoped>

</style>