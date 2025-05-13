<template>
  <div class="flex flex-col md:flex-row gap-4">
    <SharedPanel class="w-full">
      <SharedTypography
        tag="p"
        variant="body-extra-medium"
        weight="medium"
        :label="'Send With File'"
      />
      <ElForm
        :ref="useSendWithFile.formRef"
        :model="useSendWithFile.form"
        :rules="useSendWithFile.formRules.value"
        class="space-y-4 pt-4"
      >
        <ElFormItem prop="name">
          <SharedInput
            v-model="useSendWithFile.form.value.name"
            label="Name Campaign"
            placeholder="Name"
          />
        </ElFormItem>

        <ElFormItem prop="senderId">
          <SharedSelect
            v-model="useSendWithFile.form.value.senderId"
            :items="senderOptions"
            label="Send ID"
            placeholder="Select Sender"
          />
        </ElFormItem>

        <div>
          <ElFormItem prop="document">
            <SharedUpload
              v-model:file-list="useSendWithFile.form.value.document"
              :request-data="requestData"
              :limit="1"
              remarks="File CSV, XLSX (Limit Phone No 200,000)"
              class="w-full"
              accept=".xlsx,.csv,.txt"
            />
          </ElFormItem>
          <div class="flex flex-col md:flex-row gap-3">
            <div>
              <ElButton
                class="!border-primary-400"
                @click="handleDownloadExample('example', 'csv')"
              >
                <div class="flex gap-1 items-center justify-center">
                  <CSV class="text-primary-400" />
                  <SharedTypography
                    tag="p"
                    variant="body-extra-small"
                    weight="medium"
                    class="text-primary-400"
                    label="Download Example (CSV)"
                  />
                </div>
              </ElButton>
            </div>

            <div>
              <ElButton
                class="!border-primary-400"
                @click="handleDownloadExample('example', 'xlsx')"
              >
                <div class="flex gap-1 items-center justify-center">
                  <XLS class="text-primary-400" />
                  <SharedTypography
                    tag="p"
                    variant="body-extra-small"
                    weight="medium"
                    class="text-primary-400"
                    label="Download Example (XLS)"
                  />
                </div>
              </ElButton>
            </div>
          </div>
        </div>

        <el-checkbox
          v-model="useSendWithFile.form.value.schedule"
          size="large"
          label="Set Schedule"
        />

        <div
          v-show="useSendWithFile.form.value.schedule"
          class="grid grid-cols-1 md:grid-cols-2 items-center justify-center md:gap-x-6"
        >
          <ElFormItem prop="scheduleDate">
            <SharedDatePicker
              v-model="useSendWithFile.form.value.scheduleDate"
              :label="'Date'"
              class="md:mb-1"
            />
          </ElFormItem>

          <ElFormItem prop="scheduleTime">
            <SharedTimeSelect
              v-model="useSendWithFile.form.value.scheduleTime"
              :label="'Time'"
              class="!m-0"
            />
          </ElFormItem>

          <ElFormItem prop="timezone" class="md:col-span-2">
            <SharedSelect
              v-model="useSendWithFile.form.value.timezone"
              label="Time zones"
              :items="TIME_ZONES"
            />
          </ElFormItem>
        </div>

        <div
          v-show="verified"
          class="grid grid-cols-1 md:grid-cols-4 items-center bg-secondary-150 rounded-lg py-8 px-4 md:gap-x-4 gap-y-4"
        >
          <div
            v-for="(result, index) in useSendWithFile.verifiedResults.value"
            :key="index"
            class="col-span-2"
          >
            <SharedTypography
              tag="p"
              variant="body-small"
              :label="result.label"
            />
            <SharedInput readonly :value="result.value" class="" />
          </div>
        </div>

        <div class="flex justify-end">
          <SharedButton
            v-show="verified"
            type="primary"
            class="!bg-primary-400 !h-[40px] !w-auto"
            @click="handleSendClick"
          >
            <div
              v-if="useSendWithFile.form.value.schedule"
              class="flex items-center gap-2"
            >
              <div>
                <IconsSchedule />
              </div>
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="'Set Schedule Message'"
              />
            </div>
            <div v-else class="flex items-center gap-2">
              <div>
                <IconsPaperAirplane class="text-white" />
              </div>
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="'Send Now'"
              />
            </div>
          </SharedButton>
          <SharedButton
            v-show="!verified"
            type="primary"
            class="!bg-primary-400 !h-[40px] !w-auto"
            @click="handleVerifyClick"
          >
            <SharedTypography tag="p" variant="body-small" :label="'Verify'" />
          </SharedButton>
        </div>
      </ElForm>
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import CSV from "~/components/icons/CSV.vue";
import PaperAirplane from "~/components/icons/PaperAirplane.vue";
import XLS from "~/components/icons/XLS.vue";
import useSendWithFileComposable from "~/composables/send-with-file/use.send.with.file.composable";
import useSendingComposable from "~/composables/sending/use.sending.composable";
import useUploadVerifyComposable from "~/composables/upload/use.upload.verify.composable";
import { exportData } from "~/helpers/file";
import type { DocumentUploadType } from "~/types/common/document.common";
import { TIME_ZONES } from "~/utils/constants/timezone.constant";

const useSendWithFile = useSendWithFileComposable();
const useSenderId = useSendingComposable();
const alertDialogStore = useAlertDialogStore();
const { verifyUploadFile } = useUploadVerifyComposable();
const verified = ref<boolean>(false);

const exampleMessages = [
  {
    "Phone Number": 85566999999999,
    Message: "Hello John",
  },
  {
    "Phone Number": 85566999999998,
    Message: "Hello Jane",
  },
];

useSenderId.query.value.limit = 0;
useSenderId.query.value.status = ["ACTIVE"];

await useSenderId.get();

const requestData = {
  type: "campaign" as DocumentUploadType,
};

const senderOptions = computed(() =>
  useSenderId.senders.value.items.map((sender) => ({
    label: sender.sender_id,
    value: sender.sender_id,
  }))
);

const handleDownloadExample = (fileName: string, fileType: "xlsx" | "csv") => {
  exportData(exampleMessages, { fileName, fileType });
};

const handleVerifyClick = async () => {
  if (!useSendWithFile.formRef.value) return;

  await useSendWithFile.formRef.value.validate(async (valid, fields) => {
    if (!valid) {
      return;
    }
    useSendWithFile.verifiedResults.value = await verifyUploadFile(
      useSendWithFile.form.value.document || null,
      () => {
        verified.value = true;
      }
    );
  });
};

const handleSendClick = async () => {
  if (!useSendWithFile.formRef.value) return;

  await useSendWithFile.formRef.value.validate(async (valid, fields) => {
    if (!valid) {
      return;
    }

    if (!verified) {
      useSendWithFile.verifiedResults.value = await verifyUploadFile(
        useSendWithFile.form.value.document || null
      );
      return;
    }

    alertDialogStore.isAlertDialogOpen = true;
    alertDialogStore.confirmBtnLabel = "Send";
    alertDialogStore.header.title = "Quick Send";
    alertDialogStore.header.icon = PaperAirplane;
    alertDialogStore.description = "Are you sure to make this campaign?";
    alertDialogStore.onConfirm = async () => await useSendWithFile.create();
  });
};

watch(
  () => useSendWithFile.form.value.document,
  () => {
    if (useSendWithFile.form.value.document?.length === 0)
      verified.value = false;
  }
);
</script>

<style scoped></style>
