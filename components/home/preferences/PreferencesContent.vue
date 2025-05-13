<template>
  <div class="space-y-5">
    <div>
      <shared-typography
        tag="h1"
        weight="medium"
        variant="body-extra-medium"
        :label="'Credit Warning'"
      />
      <div class="flex flex-col lg:flex-row lg:items-center gap-10 py-6">
        <div class="flex flex-col items-end lg:flex-row gap-4">
          <div class="w-full lg:w-[422px]">
            <SharedSelect
              label="When credit falls below"
              :items="[
                { label: 'Option 1', value: 1 },
                { label: 'Option 2', value: 2 },
              ]"
            />
          </div>
          <div class="w-full lg:w-[422px]">
            <SharedSelect
              label="Notify me by"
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
            :label="'On/Off Alert'"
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
        :label="'Subscription Warning'"
      />
      <div class="flex flex-col lg:flex-row lg:items-center gap-10 py-6">
        <div class="flex flex-col items-end lg:flex-row gap-4">
          <div class="w-full lg:w-[422px]">
            <SharedSelect
              label="Number of Days Before Subscription Period End"
              :items="[
                { label: 'Option 1', value: 1 },
                { label: 'Option 2', value: 2 },
              ]"
            />
          </div>
          <div class="w-full lg:w-[422px]">
            <SharedSelect
              label="Notify me by"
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
            :label="'On/Off Alert'"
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
          :label="'Cancel'"
        />
      </ElButton>
      <ElButton class="!bg-primary-400 !h-9">
        <shared-typography
          tag="p"
          variant="body-small"
          class="text-white"
          :label="'Save Changes'"
        />
      </ElButton>
    </div>
  </div>
</template>

<script setup lang="ts"></script>
