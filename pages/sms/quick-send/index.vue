<template>
  <div class="flex flex-col md:flex-row gap-4">
    <SharedPanel class="w-full">
      <SharedTypography
        tag="p"
        variant="body-extra-medium"
        weight="medium"
        :label="$t('menu.quick_send')"
      />
      <ElForm
        :ref="useQuickSend.formRef"
        :model="useQuickSend.form"
        :rules="useQuickSend.formRules.value"
        class="space-y-5"
      >
        <div class="space-y-1">
          <ElFormItem prop="receiver">
            <SharedPhoneInput
              v-model:select="useQuickSend.form.value.countryCode"
              v-model="useQuickSend.form.value.receiver"
              :label="$t('sms.receiver')"
              placeholder="0XXXXXXXXXX, 855XXXXXXXX"
              @keydown="handlePhoneKeydown"
            />
          </ElFormItem>

          <div class="flex justify-between items-center text-gray-600">
            <div class="flex items-center gap-2">
              <div>
                <IconsInfo class="w-[15px] h-[15px]" />
              </div>
              <SharedTypography
                tag="p"
                variant="body-small"
                class="text-secondary-600"
                :label="
                  $t('sms.add_phone_number_choose_delimiter') + '(, . | )'
                "
              />
            </div>
            <div>
              <SharedTypography
                tag="p"
                variant="body-small"
                class="text-secondary-600"
                :label="`${receiverCount}/${MAXIMUM_RECEIVER}`"
              />
            </div>
          </div>
        </div>

        <ElFormItem prop="message">
          <ElInput type="text" :placeholder="$t('sms.enter_a_message')" />
        </ElFormItem>

        <ElFormItem prop="senderId">
          <SharedSelect
            v-model="useQuickSend.form.value.senderId"
            :items="senderOptions"
            :label="$t('sms.send_id')"
            :placeholder="$t('sms.select_sender')"
          />
        </ElFormItem>

        <div>
          <div class="flex justify-between">
            <SharedTypography tag="p" variant="body-small" :label="$t('sending.message')" />
            <SharedTypography
              tag="p"
              variant="body-small"
              :label="`${messageCount.remaining}/${messageCount.maximumLength}`"
            />
          </div>
          <ElFormItem prop="message">
            <ElInput
              type="textarea"
              :rows="5"
              v-model="useQuickSend.form.value.message"
              :placeholder="$t('sms.enter_a_message')"
            />
          </ElFormItem>
        </div>

        <SharedSMSSummary
          :characters="messageCount.length"
          :total="messageCount.messages"
          :recipients="receiverCount"
        />

        <div class="flex justify-end">
          <ElButton
            type="primary"
            class="!bg-primary-400 !h-[40px]"
            @click="handleSendClick"
          >
            <div class="flex items-center gap-2">
              <div>
                <IconsPaperAirplane class="text-white" />
              </div>
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="$t('sms.send_now')"
              />
            </div>
          </ElButton>
        </div>
      </ElForm>
    </SharedPanel>

    <SharedMessageDemo :message="useQuickSend.form.value.message" />
  </div>
</template>

<script setup lang="ts">
import PaperAirplane from "~/components/icons/PaperAirplane.vue";
import useQuickSendComposable from "~/composables/quick-send/use.quick.send.composable";
import useSendingComposable from "~/composables/sending/use.sending.composable";
import { SmsCounter } from "~/helpers/sms";
import { MAXIMUM_RECEIVER } from "~/utils/constants/sms.constant";

const delimiterPattern = /[,|. ]/;
const useQuickSend = useQuickSendComposable();
const useSenderId = useSendingComposable();
const alertDialogStore = useAlertDialogStore();
const { count } = SmsCounter;
const router = useRouter();

const messageCount = computed(() => count(useQuickSend.form.value.message));

const senderOptions = computed(() =>
  useSenderId.senders.value.items.map((sender) => ({
    label: sender.sender_id,
    value: sender.sender_id,
  }))
);

const receiverCount = computed(() => {
  // Split by delimiters: comma, dot, pipe, space
  const parts = useQuickSend.form.value.receiver.split(/[,|. ]+/);

  // Filter out empty strings and invalid formats if needed
  const validPhones = parts.filter((phone) => phone.trim().length > 0);

  return validPhones.length;
});

const getSenderIds = async () => {
  useSenderId.query.value.limit = 0;
  useSenderId.query.value.status = ["ACTIVE"];
  useSenderId.query.value.category = ["MKT"];
  await useSenderId.get();
};

//prevent user to input more delimiter if exceeded maximum receiver
const handlePhoneKeydown = (e: KeyboardEvent) => {
  const value = useQuickSend.form.value.receiver || "";
  const parts = value.split(/[,|. ]+/).filter((p) => p.trim().length > 0);

  const isDelimiter = delimiterPattern.test(e.key);

  if (parts.length >= MAXIMUM_RECEIVER && isDelimiter) {
    e.preventDefault();
  }
};

const handleSendClick = async () => {
  if (!useQuickSend.formRef.value) return;

  await useQuickSend.formRef.value.validate(async (valid, fields) => {
    if (!valid) {
      return;
    }

    alertDialogStore.isAlertDialogOpen = true;
    alertDialogStore.confirmBtnLabel = "Send";
    alertDialogStore.header.title = "Quick Send";
    alertDialogStore.header.icon = PaperAirplane;
    alertDialogStore.description =
      "Are you sure to send quick send now? This action cannot be undone, so please confirm your decision.";
    alertDialogStore.onConfirm = async () => {
      await useQuickSend.create();
      router.push("/reports/quick");
    };
  });
};

await getSenderIds();

watch(
  () => useQuickSend.form.value.receiver,
  (newVal) => {
    const numbers = newVal
      .split(/[,|. ]+/)
      .map((n) => n.trim())
      .filter((n) => n.length > 0);

    if (numbers.length > MAXIMUM_RECEIVER) {
      // Trim to maximum allowed and update the input
      useQuickSend.form.value.receiver = numbers
        .slice(0, MAXIMUM_RECEIVER)
        .join(", ");
    }
  }
);
</script>

<style scoped></style>
