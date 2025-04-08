<template>
  <div class="rounded-lg w-full md:w-[552px]">
    <div class="bg-primary px-4 py-6 rounded-t-xl">
      <SharedTypography tag="p" variant="body-extra-medium" weight="medium" class="text-white"
        :label="'Example Message'" />
    </div>
    <div class="px-4 py-6 bg-white h-[410px] rounded-b-xl">
      <div class="space-y-2">
        <SharedSms2fly size="medium" />
        <ElButton class="!border-none !bg-primary-200/10 !h-[52px] px-4 ml-8">
          <SharedTypography tag="p" variant="body-medium" weight="medium" :label="'Please Input'"
            class="text-primary/80" />
        </ElButton>
      </div>

    </div>
  </div>
</template>
