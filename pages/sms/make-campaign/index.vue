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
        <SharedSelect 
          v-model="useCampaign.form.value.contactGroup" 
          :items="contactGroupOptions" 
          label="Contact Group" 
          multiple 
          placeholder="Select contact group" 
          clearable
        />
      </ElFormItem>

      <ElFormItem prop="template">
        <SharedSelect v-model="template"  @change="handleTemplateChange" :items="templateOptions" label="Template" placeholder="Select template" />
      </ElFormItem>

      <div>
        <div class="flex justify-between">
          <SharedTypography tag="p" variant="body-small" :label="'Message'" />
          <SharedTypography tag="p" variant="body-small" :label="`${messageCount.remaining}/${messageCount.maximumLength}`" />
        </div>
        <ElFormItem prop="message">
          <ElInput type="textarea" v-model="useCampaign.form.value.message" :autosize="{ minRows: 8 }" placeholder="Enter a message..." />
        </ElFormItem>
      </div>

      <div class="flex flex-col">
        <ElFormItem prop="schedule">
          <el-checkbox v-model="useCampaign.form.value.schedule" size="large" label="Set Schedule" />
        </ElFormItem>
        

        <div v-show="useCampaign.form.value.schedule" class="grid grid-cols-1 md:grid-cols-2 items-center justify-center md:gap-x-6">
          <ElFormItem prop="scheduleDate">
             <SharedDatePicker v-model="useCampaign.form.value.scheduleDate" placeholder="Pick a date" :label="'Date'" class="md:mb-1"/>
          </ElFormItem>

          <ElFormItem prop="scheduleTime">
            <SharedTimeSelect v-model="useCampaign.form.value.scheduleTime" :label="'Time'" class="!m-0"/>
          </ElFormItem>

          <ElFormItem prop="timezone" class="md:col-span-2">
            <SharedSelect v-model="useCampaign.form.value.timezone" label="Time zones" :items="TIME_ZONES" />
          </ElFormItem>
        </div>
      </div>

      <SharedSMSSummary 
        :characters="messageCount.length" 
        :total="messageCount.messages" 
        :recipients="totalRecipients" 
        :creditUse="messageCount.messages" 
      />

      <div class="flex justify-end mt-6">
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
            <SharedTypography tag="p" variant="body-small" :label="'Start'" />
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
import useTemplateComposable from '~/composables/template/use.template.composable';
import { SmsCounter } from '~/helpers/sms';
import { TIME_ZONES } from '~/utils/constants/timezone.constant';

const alertDialogStore = useAlertDialogStore()
const useCampaign = useCampaignComposable()
const useSenderId = useSendingComposable()
const useContactGroup = useContactGroupComposable()
const useTemplate = useTemplateComposable()
const router = useRouter()
const { count } = SmsCounter

const template = ref<string>('')

//count based on selected group contacts
const messageCount = computed(() => count(useCampaign.form.value.message))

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

const templateOptions = computed(() => 
  useTemplate.templates.value.items
  .filter((template) => template.status === true)
  .map((template) => ({ label: template.name, value: template.message }))
);

const getSenderId = async () => {
  useSenderId.query.value.limit = 0
  useSenderId.query.value.category = ["MKT"]
  useSenderId.query.value.status = ["ACTIVE"]
  await useSenderId.get()
}

const getContactGroup = async () => {
  useContactGroup.query.value.limit = 0
  useContactGroup.query.value.isEnable = true
  await useContactGroup.get()
}

const getTemplate = async () => {
  useTemplate.query.value.limit = 0
  await useTemplate.get()
}

const handleTemplateChange = (value: string) => {
  useCampaign.form.value.message = value
}

const handleSendClick = async () => {
  if (!useCampaign.formRef.value) return;

  await useCampaign.formRef.value.validate(async (valid, fields) => {
    if (!valid) {
      return
    }

    alertDialogStore.confirmBtnLabel = 'Start'
    alertDialogStore.header.title = 'Make Campaign'
    alertDialogStore.header.icon = PaperAirplane
    alertDialogStore.description = 'Are you sure to make this campaign?'
    alertDialogStore.onConfirm = async () => {
      await useCampaign.create()
      router.push('/reports/campaigns')
    }
    alertDialogStore.isAlertDialogOpen = true
  });

}

await getSenderId()
await getContactGroup()
await getTemplate()

</script>