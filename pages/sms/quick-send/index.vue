<template>
  <div>
    <SharedTypography tag="p" variant="body-extra-medium" weight="medium" :label="'Quick Send'"/>
    <form action="" class="space-y-4 pt-4">
      <div class="space-y-1">
        <SharedInput 
          v-model="receiverInput" 
          :maxlength="maximumReceiver"
          label="Receiver" 
          placeholder="0XXXXXXXXXX,66XXXXXXXX"
        />
        <div class="flex justify-between items-center text-gray-600">
          <div class="flex items-center gap-2">
            <div><IconsInfo class="w-[15px] h-[15px]"/></div>
            <SharedTypography tag="p" variant="body-small" class="text-secondary-600" :label="'**Add Phone Number choose delimiter (, . | )'"/>
          </div>
          <div>
            <SharedTypography tag="p" variant="body-small" class="text-secondary-600" :label="`${countedInputReceiverChar}/${maximumReceiver}`"/>
          </div>
        </div>
      </div>

      <SharedSelect
          :items="[]"
          label="Send ID" 
          placeholder="Select Sender"
        />

      <div>
        <div class="flex justify-between">
          <SharedTypography tag="p" variant="body-small" :label="'Message'"/>
          <SharedTypography tag="p" variant="body-small" :label="`${countedMessageChar}/${maximumMessage}`"/>
        </div>
        <ElInput
          type="textarea"
          :rows="5"
          v-model="messageInput"
          :maxlength="maximumMessage"
          placeholder="Enter a message..."
        />
      </div>

      <el-checkbox v-model="schedule" size="large" label="Set Schedule" />

      <div v-show="schedule" class="grid grid-cols-2 gap-8">
        <div>
          <SharedTypography tag="p" variant="body-small" :label="'Date'"/>
          <el-date-picker
            v-model="date"
            type="date"
            placeholder="Pick a day"
            :size="'large'"
            class="!w-full"
          />
        </div>
        <div>
          <SharedTypography tag="p" variant="body-small" :label="'Time'"/>
          <el-time-picker 
            v-model="time"
            size="large" 
            class="!w-full"
          />
        </div>
        <div class="col-span-2">
          <SharedSelect
            label="Frequency"
            :items="[]"
          />
        </div>
      </div>

        <div class="grid grid-cols-4 items-center bg-secondary-150 rounded-lg py-8 px-4 gap-y-4">
          <SharedTypography tag="p" variant="body-small" :label="'Characters'"/>
          <SharedInput 
            readonly
            value="0"
          />

          <SharedTypography tag="p" variant="body-small" class="text-end pr-10" :label="'Total'"/>
          <SharedInput 
            readonly
            value="0"
          />

          <SharedTypography tag="p" variant="body-small" :label="'Total Number of Recipients'"/>
          <SharedInput 
            readonly
            value="0"
            class="col-span-3"
          />

          <SharedTypography tag="p" variant="body-small" :label="'Credit Use'"/>
          <SharedInput
            readonly 
            value="0"
            class="col-span-3"
          />
        </div>

        <div class="flex justify-end">
          <ElButton type="primary" class="!bg-primary-300 !h-[40px]">
            <div v-if="schedule" class="flex items-center gap-2">
              <div><IconsSchedule/></div>
              <SharedTypography tag="p" variant="body-small" :label="'Set Schedule Message'"/>
            </div>
            <div v-else class="flex items-center gap-2">
              <div><IconsPaperAirplane class="text-white"/></div>
              <SharedTypography tag="p" variant="body-small" :label="'Send Now'"/>
            </div>
          </ElButton>
        </div>
    </form>

    <Teleport defer to="#right-side-content">
      <div class="rounded-lg">
        <div class="bg-primary px-4 py-6 rounded-t-xl">
          <SharedTypography tag="p" variant="body-extra-medium" weight="medium" class="text-white" :label="'Example Message'"/>
        </div>
        <div class="px-4 py-6 bg-white h-[410px] rounded-b-xl">
          <div class="space-y-2">
            <SharedSms2fly size="medium"/>
            <ElButton class="!border-none !bg-primary-200/10 !h-[52px] px-4 ml-8">
              <SharedTypography 
                tag="p" 
                variant="body-medium" 
                weight="medium"
                :label="'Please Input'"
                class="text-primary/80"
              />
            </ElButton>
          </div>
          
        </div>
      </div>
    </Teleport>

  </div>
</template>

<script setup lang="ts">
const maximumReceiver = 10000
const maximumMessage = 160

const messageInput = ref<string>('')
const receiverInput = ref<string>('')
const schedule = ref()
const date = ref()
const time = ref()

const countedInputReceiverChar = computed(() => {
  return receiverInput.value.length
})

const countedMessageChar = computed(() => {
  return messageInput.value.length
})

</script>

<style scoped>

</style>