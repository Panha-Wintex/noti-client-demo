<template>
  <div class="flex flex-col md:flex-row gap-4">
    <SharedPanel class="w-full">
      <SharedTypography
        tag="p"
        variant="body-extra-medium"
        weight="bold"
        :label="$t('menu.send_with_file')"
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
            :label="$t('sms.name_campaign')"
            :placeholder="$t('sms.name')"
          />
        </ElFormItem>

        <ElFormItem prop="senderId">
          <SharedSelect
            v-model="useSendWithFile.form.value.senderId"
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

        <ElFormItem prop="countryUid">
          <SharedSelect
            v-model="useSendWithFile.form.value.countryUid"
            :items="useCountry.countryCodeOptions.value"
            filterable
            remote
            reserve-keyword
            remote-show-suffix
            :loading="selectLoading"
            :remote-method="countrySelectRemoteMethod"
            :label="$t('Country Code')"
            :placeholder="$t('Select country code')"
          />
        </ElFormItem>

        <div>
          <ElFormItem prop="document">
            <SharedUpload
              v-model:file-list="useSendWithFile.form.value.document"
              :request-data="requestData"
              :limit="1"
              :remarks="`${$t('file')} CSV, XLSX (${$t(
                'limit_phone_no'
              )} 200,000)`"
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
                    :label="$t('download_example') + '(CSV)'"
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
                    :label="$t('download_example') + '(XLS)'"
                  />
                </div>
              </ElButton>
            </div>
          </div>
        </div>

        <el-checkbox
          v-model="useSendWithFile.form.value.schedule"
          size="large"
          :label="$t('sms.set_schedule')"
        />

        <div
          v-show="useSendWithFile.form.value.schedule"
          class="grid grid-cols-1 md:grid-cols-2 items-center justify-center md:gap-x-6"
        >
          <ElFormItem prop="scheduleDate">
            <SharedDatePicker
              v-model="useSendWithFile.form.value.scheduleDate"
              :label="$t('date')"
              class="md:mb-1"
            />
          </ElFormItem>

          <ElFormItem prop="scheduleTime">
            <SharedTimeSelect
              v-model="useSendWithFile.form.value.scheduleTime"
              :label="$t('time')"
              class="!m-0"
            />
          </ElFormItem>

          <ElFormItem prop="timezone" class="md:col-span-2">
            <SharedSelect
              v-model="useSendWithFile.form.value.timezone"
              :label="$t('time_zone')"
              :items="TIME_ZONES"
            />
          </ElFormItem>
        </div>

        <div v-show="verified">
          <SharedContactVerification
            :verified-results="verifiedResults"
          />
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
                :label="$t('sms.send_now')"
              />
            </div>
          </SharedButton>
          <SharedButton
            v-show="!verified"
            type="primary"
            class="!bg-primary-400 !h-[40px] !w-auto"
            @click="handleVerifyClick"
          >
            <SharedTypography tag="p" variant="body-small" :label="$t('verify')" />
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
import { useCountryComposable } from "~/composables/country/use.country.composable";
import useSendWithFileComposable from "~/composables/send-with-file/use.send.with.file.composable";
import useSendingComposable from "~/composables/sending/use.sending.composable";
import useUploadVerifyComposable from "~/composables/upload/use.upload.verify.composable";
import { exportData } from "~/helpers/file";
import type { DocumentUploadType } from "~/types/common/document.common";
import type { CreateVerifyFileDTO } from "~/types/dto/contact/contact.dto";
import { TIME_ZONES } from "~/utils/constants/timezone.constant";
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

const useSendWithFile = useSendWithFileComposable();
const useSenderId = useSendingComposable();
const alertDialogStore = useAlertDialogStore();
const { verifyUploadFile, verifiedResults } = useUploadVerifyComposable();
const useCountry = useCountryComposable();
const { config } = useWebConfigStore()
const verified = ref<boolean>(false);
const router = useRouter();
const selectLoading = ref<boolean>(false);
const { t } = useI18n();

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

const countrySelectRemoteMethod = useDebounceFn(async (query: string) => {
  selectLoading.value = true;
  useCountry.query.value.q = query
  await useCountry.get(config?.brand_key as string);
  selectLoading.value = false;
}, DEFAULT_DEBOUNCE_MS);

const senderIdSelectRemoteMethod = useDebounceFn(async (query: string) => {
  selectLoading.value = true;
  useSenderId.query.value.q = query
  useSenderId.query.value.limit = 0;
  useSenderId.query.value.category = ["MKT"];
  useSenderId.query.value.status = ["ACTIVE"];
  await useSenderId.get();
  selectLoading.value = false;
}, DEFAULT_DEBOUNCE_MS);


const requestData = {
  type: "campaign" as DocumentUploadType,
};

const senderOptions = computed(() =>
  (useSenderId.senders.value.items || []).map((sender) => ({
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

    const payload: CreateVerifyFileDTO = {
      //@ts-ignore
      filePath: useSendWithFile.form.value.document[0].response.data[0].filePath,
      type: 'campaign',
      country_code_uid: useSendWithFile.form.value.countryUid as string,
    }

    await verifyUploadFile( payload, () => { verified.value = true});
  });
};

const handleSendClick = async () => {
  if (!useSendWithFile.formRef.value) return;

  await useSendWithFile.formRef.value.validate(async (valid, fields) => {
    if (!valid) {
      return;
    }

    alertDialogStore.isAlertDialogOpen = true;
    alertDialogStore.confirmBtnLabel = "Start";
    alertDialogStore.header.title = t('sms.make_campaign');
    alertDialogStore.header.icon = PaperAirplane;
    alertDialogStore.description = t('menu.confirmation_make_campaign');
    alertDialogStore.onConfirm = async () => {
      await useSendWithFile.create();
      router.push("/reports/campaigns");
    };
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
