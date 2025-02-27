<template>
  <div class="bg-secondary-150 rounded-xl p-5">
    <SharedTypography
      tag="h4"
      variant="headline-4"
      weight="medium"
      label="Coupon Code"
    />

    <div class="flex items-center gap-4 py-3">
      <SharedInput placeholder="Coupon Code"/>
      <ElButton class="!h-[44px] !bg-primary-300">
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          class="text-white"
          label="Apply"
        />
      </ElButton>
    </div>

    <div class="pt-2 pb-8 space-y-3">
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          label="Package - "
        />
      </div>
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          label="Amount of credit 0"
        />
      </div>
      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          label="Service life 0 Day"
        />
      </div>

      <div class="flex items-start gap-3">
        <div>
          <IconsGreenCheck/>
        </div>
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          label="Sender Maximum 0"
        />
      </div>
    </div>
   

    <div>
      <ElButton class="!w-full !h-[52px] !bg-primary !text-white">
        <SharedTypography
          tag="p"
          variant="body-medium"
          weight="medium"
          label="Confirm"
        />
      </ElButton>
    </div>

  </div>
</template>

<script setup lang="ts">

</script>

<style scoped>

</style>