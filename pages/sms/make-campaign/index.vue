<template>
  <div class="flex flex-col md:flex-row gap-4">
   <SharedPanel class="w-full">
    <SharedTypography tag="p" variant="body-extra-medium" weight="medium" :label="'Make Campaign'" />
    <ElForm :ref="useCampaign.formRef" :model="useCampaign.form" :rules="useCampaign.formRules.value">
      <ElFormItem prop="name">
        <SharedInput v-model="useCampaign.form.value.name" label="Name Campaign" placeholder="Name" />
      </ElFormItem>

      <ElFormItem prop="senderId">
        <SharedSelect v-model="useCampaign.form.value.senderId" :items="senderOptions" label="Sender ID" placeholder="Select sender" />
      </ElFormItem>

      <ElFormItem prop="contactGroup">
        <SharedSelect v-model="useCampaign.form.value.contactGroup" :items="contactGroupOptions" label="Contact Group" multiple placeholder="Select contact group" />
      </ElFormItem>

      <div>
        <div class="flex justify-between">
          <SharedTypography tag="p" variant="body-small" :label="'Message'" />
          <SharedTypography tag="p" variant="body-small" :label="`${useCampaign.form.value.message.length}/${MAXIMUM_MESSAGE}`" />
        </div>
        <ElFormItem prop="message">
          <ElInput type="textarea" v-model="useCampaign.form.value.message" :maxlength="MAXIMUM_MESSAGE" :autosize="{ minRows: 8 }"
          placeholder="Enter a message..." />
        </ElFormItem>
      </div>

      <div class="flex flex-col">
        <el-checkbox size="large" label="SMS Tracking (Create Short Link URL)" />

        <ElFormItem prop="schedule">
          <el-checkbox v-model="useCampaign.form.value.schedule" size="large" label="Set Schedule" />
        </ElFormItem>
        

        <div v-show="useCampaign.form.value.schedule" class="grid grid-cols-2 gap-8">
          <div>
            <SharedTypography tag="p" variant="body-small" :label="'Date'" />
            <ElFormItem prop="scheduleDate">
              <el-date-picker v-model="useCampaign.form.value.scheduleDate" type="date" placeholder="Pick a day" :size="'large'" class="!w-full" />
            </ElFormItem>
          </div>

          <div>
            <SharedTypography tag="p" variant="body-small" :label="'Time'" />
            <ElFormItem prop="scheduleTime">
              <el-time-picker v-model="useCampaign.form.value.scheduleTime" size="large" class="!w-full" />
            </ElFormItem>
            
          </div>
          <div class="col-span-2">
            <ElFormItem prop="timezone">
              <SharedSelect v-model="useCampaign.form.value.timezone" label="Time zones" :items="TIME_ZONES" />
            </ElFormItem>
          </div>
        </div>

        <el-checkbox size="large" label="Create template base on this message" />
      </div>

      <SharedSMSSummary 
        :characters="useCampaign.form.value.message.length" 
        :total="useCampaign.form.value.message.length" 
        :recipients="totalRecipients" 
        :creditUse="useCampaign.form.value.message.length" 
      />

      <div class="flex justify-end">
        <ElButton type="primary" class="!bg-primary-300 !h-[40px]" @click="handleSendClick">
          <div v-if="useCampaign.form.value.schedule" class="flex items-center gap-2">
            <div>
              <IconsSchedule />
            </div>
            <SharedTypography tag="p" variant="body-small" :label="'Set Schedule Message'" />
          </div>
          <div v-else class="flex items-center gap-2">
            <div>
              <IconsPaperAirplane class="text-white" />
            </div>
            <SharedTypography tag="p" variant="body-small" :label="'Send Now'" />
          </div>
        </ElButton>
      </div>
    </ElForm>
   </SharedPanel>

    <SharedMessageDemo :message="useCampaign.form.value.message" />

  </div>
</template>

<script setup lang="ts">
import PaperAirplane from '~/components/icons/PaperAirplane.vue';
import useCampaignComposable from '~/composables/campaign/use.campaign.composable';
import useContactGroupComposable from '~/composables/contact/use.contact.group.composable';
import useSendingComposable from '~/composables/sending/use.sending.composable';
import { MAXIMUM_MESSAGE } from '~/utils/constants/sms.constant';
import { TIME_ZONES } from '~/utils/constants/timezone.constant';

const alertDialogStore = useAlertDialogStore()
const useCampaign = useCampaignComposable()
const useSenderId = useSendingComposable()
const useContactGroup = useContactGroupComposable()

useSenderId.query.value.limit = 0
useSenderId.query.value.status = ["ACTIVE"]

useContactGroup.query.value.limit = 0
useContactGroup.query.value.isEnable = true

//count based on selected group contacts
const totalRecipients = computed(() => {
  return useCampaign.form.value.contactGroup.reduce((acc: number, groupUid) => {
    const group = useContactGroup.contactGroups.value.items.find(g => g.uid === groupUid);
    const recipientCount = group?.contact_amount ?? 0;
    return acc + recipientCount;
  }, 0);
});

const senderOptions = computed(() => 
  useSenderId.senders.value.items.map((sender) => ({ label: sender.sender_id, value: sender.sender_id }))
);

const contactGroupOptions = computed(() => 
  useContactGroup.contactGroups.value.items.map((group) => ({ label: group.name, value: group.uid }))
);

const handleSendClick = async () => {
  if (!useCampaign.formRef.value) return;

  await useCampaign.formRef.value.validate(async (valid, fields) => {
    if (!valid) {
      return
    }

    alertDialogStore.isAlertDialogOpen = true
    alertDialogStore.confirmBtnLabel = 'Send'
    alertDialogStore.header.title = 'Quick Send'
    alertDialogStore.header.icon = PaperAirplane
    alertDialogStore.description = 'Are you sure to create this campaign? This action cannot be undone, so please confirm your decision.'
    alertDialogStore.onConfirm = async () => await useCampaign.create()
  });

}

await useSenderId.get()
await useContactGroup.get()

</script>

<style scoped></style>