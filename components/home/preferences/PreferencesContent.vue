<template>
  <div class="space-y-5">
    <div>
      <shared-typography
        tag="h1"
        weight="medium"
        variant="body-extra-medium"
        :label="$t('credit_warning')"
      />
      <div class="flex flex-col lg:flex-row lg:items-center gap-10 py-6">
        <div class="flex flex-col items-end lg:flex-row gap-4">
          <div class="w-full lg:w-[422px]">
            <SharedSelect
              :label="$t('when_credit_falls_below')"
              :items="[
                { label: 'Option 1', value: 1 },
                { label: 'Option 2', value: 2 },
              ]"
            />
          </div>
          <div class="w-full lg:w-[422px]">
            <SharedSelect
              :label="$t('notify_me_by')"
              :items="[
                { label: 'Option 1', value: 1 },
                { label: 'Option 2', value: 2 },
              ]"
            />
          </div>
        </div>
        <div class="space-x-2">
          <ElSwitch />
          <shared-typography
            tag="span"
            variant="body-small"
            :label="$t('on_off_alert')"
          />
        </div>
      </div>
      <hr />
    </div>
    <div>
      <shared-typography
        tag="h1"
        weight="medium"
        variant="body-extra-medium"
        :label="$t('subscription_warning')"
      />
      <div class="flex flex-col lg:flex-row lg:items-center gap-10 py-6">
        <div class="flex flex-col items-end lg:flex-row gap-4">
          <div class="w-full lg:w-[422px]">
            <SharedSelect
              :label="$t('number_of_days_before_subscription_period_end')"
              :items="[
                { label: 'Option 1', value: 1 },
                { label: 'Option 2', value: 2 },
              ]"
            />
          </div>
          <div class="w-full lg:w-[422px]">
            <SharedSelect
              :label="$t('notify_me_by')"
              :items="[
                { label: 'Option 1', value: 1 },
                { label: 'Option 2', value: 2 },
              ]"
            />
          </div>
        </div>
        <div class="space-x-2">
          <ElSwitch />
          <shared-typography
            tag="span"
            variant="body-small"
            :label="$t('on_off_alert')"
            class="text-nowrap"
          />
        </div>
      </div>
      <hr />
    </div>
    <div class="flex justify-end">
      <ElButton class="!h-9">
        <shared-typography
          tag="p"
          weight="medium"
          variant="body-small"
          class="text-secondary-800"
          :label="$t('cancel')"
        />
      </ElButton>
      <ElButton class="!bg-primary-300 !h-9">
        <shared-typography
          tag="p"
          variant="body-small"
          class="text-white"
          :label="$t('save_changes')"
        />
      </ElButton>
    </div>
  </div>
</template>

<script setup lang="ts"></script>
