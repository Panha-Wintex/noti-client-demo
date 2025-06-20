<template>
  <div class="flex flex-col md:flex-row gap-4">
    <SharedPanel class="w-full">
      <button class="cursor-default" id="campaign">
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          weight="bold"
          :label="$t('menu.make_campaign')"
        />
      </button>

      <ElForm
        :ref="useCampaign.formRef"
        :model="useCampaign.form"
        :rules="useCampaign.formRules.value"
        class="pt-4"
      >
        <ElFormItem prop="name">
          <SharedInput
            v-model="useCampaign.form.value.name"
            :label="$t('sms.name_campaign')"
            :placeholder="$t('sms.name')"
          />
        </ElFormItem>

        <div class="grid grid-cols-2 gap-4">
          <ElFormItem prop="senderId">
            <SharedSelect 
              v-model="useCampaign.form.value.senderId" 
              :items="senderOptions" 
              filterable 
              remote
              reserve-keyword 
              remote-show-suffix 
              :loading="selectLoading"
              :remote-method="senderIdSelectRemoteMethod"
              :label="$t('menu.sender_id')"
              :placeholder="$t('sms.select_sender')" 
            />
          </ElFormItem>
          <div class="flex flex-col w-full mt-2 gap-y-1.5">
            <SharedTypography
              tag="span"
              variant="body-small"
              weight="normal"
              :label="$t('sms.contact_group')"
            />
            <ElFormItem class="w-full">
              <el-autocomplete
                ref="autocompleteRef"
                v-model="useContactGroup.query.value.q"
                :fetch-suggestions="(value: string, cb: any) => {                
                useContactGroup.get(cb);
              }"
                :trigger-on-focus="true"
                size="large"
                class="w-full"
                :placeholder="$t('sms.select_contact_group')"
                @select="(item: any) => { 
                useCampaign.form.value.contactGroup = [item.uid];
                useContactGroup.query.value.q = item.name;
                recipientCount = item.contact_amount;
                nextTick(() => {
                  blurInput();
                });
              }"
              >
                <template #default="{ item }">
                  <div class="flex items-center gap-2">
                    <SharedTypography
                      tag="span"
                      variant="body-small"
                      weight="semibold"
                      class="text-secondary-900 dark:text-secondary-450"
                      :label="item.name"
                    />
                  </div>
                </template>
              </el-autocomplete>
            </ElFormItem>
          </div>
        </div>

        <SmsMessage
          :messageCount="messageCount"
          v-model="useCampaign.form.value.message"
          :placeholder="$t('sms.enter_message')"
        />

        <div class="flex flex-col">
          <ElFormItem prop="schedule">
            <el-checkbox
              v-model="useCampaign.form.value.schedule"
              size="large"
              :label="$t('sms.set_schedule')"
            />
          </ElFormItem>

          <div
            v-show="useCampaign.form.value.schedule"
            class="grid grid-cols-1 md:grid-cols-2 items-center justify-center md:gap-x-6"
          >
            <ElFormItem prop="scheduleDate">
              <SharedDatePicker
                v-model="useCampaign.form.value.scheduleDate"
                :label="$t('date')"
                class="md:mb-1"
              />
            </ElFormItem>

            <ElFormItem prop="scheduleTime">
              <SharedTimeSelect
                v-model="useCampaign.form.value.scheduleTime"
                :label="$t('time')"
                class="!m-0"
              />
            </ElFormItem>

            <ElFormItem prop="timezone" class="md:col-span-2">
              <SharedSelect
                v-model="useCampaign.form.value.timezone"
                :label="$t('time_zone')"
                :items="TIME_ZONES"
              />
            </ElFormItem>
          </div>
        </div>

        <SharedSMSSummary
          :characters="messageCount.length"
          :total="messageCount.messages"
          :recipients="recipientCount"
          :creditUse="messageCount.messages"
        />

        <div class="flex justify-end mt-6">
          <ElButton
            type="primary"
            class="!bg-primary-400 !h-[40px]"
            @click="handleSendClick"
          >
            <div
              v-if="useCampaign.form.value.schedule"
              class="flex items-center gap-2"
            >
              <div>
                <IconsSchedule />
              </div>
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="$t('set_schedule_message')"
              />
            </div>
            <div v-else class="flex items-center gap-2">
              <div>
                <IconsPaperAirplane class="text-white" />
              </div>
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="$t('start')"
              />
            </div>
          </ElButton>
        </div>
      </ElForm>
    </SharedPanel>

    <SharedMessageDemo :message="useCampaign.form.value.message" />
  </div>
</template>

<script setup lang="ts">
import PaperAirplane from "~/components/icons/PaperAirplane.vue";
import useCampaignComposable from "~/composables/campaign/use.campaign.composable";
import useContactGroupComposable from "~/composables/contact/use.contact.group.composable";
import useSendingComposable from "~/composables/sending/use.sending.composable";
import { SmsCounter } from "~/helpers/sms";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import { TIME_ZONES } from "~/utils/constants/timezone.constant";
import { useDebounceFn } from '@vueuse/core';

const alertDialogStore = useAlertDialogStore();
const useCampaign = useCampaignComposable();
const useSenderId = useSendingComposable();
const useContactGroup = useContactGroupComposable();
const { count } = SmsCounter;
const { t } = useI18n();
const selectLoading = ref<boolean>(false)

const recipientCount = ref<number>(0);
const autocompleteRef = ref();
const router = useRouter();
// helper to blur current focused element
const blurInput = () => {
  if (typeof document !== "undefined") {
    (document.activeElement as HTMLElement | null)?.blur();
  }
};

useContactGroup.query.value.limit = 0;
useContactGroup.query.value.isEnable = true;

//count based on selected group contacts
const messageCount = computed(() => count(useCampaign.form.value.message));

const senderOptions = computed(() =>
  (useSenderId.senders.value.items || []).map((sender) => ({
    label: sender.sender_id,
    value: sender.sender_id,
  }))
);

const contactGroupOptions = computed(() =>
  (useContactGroup.contactGroups.value.items || []).map((group) => ({
    label: group.name,
    value: group.uid,
  }))
);

const handleSendClick = async () => {
  if (!useCampaign.formRef.value) return;

  await useCampaign.formRef.value.validate(async (valid, fields) => {
    if (!valid) {
      return;
    }

    alertDialogStore.isAlertDialogOpen = true;
    alertDialogStore.confirmBtnLabel = "Start";
    alertDialogStore.header.title = t("sms.make_campaign");
    alertDialogStore.header.icon = PaperAirplane;
    alertDialogStore.description = t("menu.confirmation_make_campaign");
    alertDialogStore.onConfirm = async () => {
      await useCampaign.create(async () => {
        router.push("/reports/campaigns");
      });
    };
  });
};

const senderIdSelectRemoteMethod = useDebounceFn(async (query: string) => {
  selectLoading.value = true;
  useSenderId.query.value.q = query
  useSenderId.query.value.limit = 0;
  useSenderId.query.value.category = ["MKT"];
  useSenderId.query.value.status = ["ACTIVE"];
  await useSenderId.get();
  selectLoading.value = false;
}, DEFAULT_DEBOUNCE_MS)

</script>

<style scoped>
:deep(.el-autocomplete .el-input .el-input__wrapper) {
  @apply !h-[46px] !rounded-[10px];
}
</style>
