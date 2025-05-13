<template>
  <div class="flex flex-col md:flex-row gap-4">
    <SharedPanel class="w-full">
      <div
        class="flex items-center gap-4 cursor-pointer"
        @click="handleBackClick"
      >
        <IconsLongRightArrow class="rotate-180 text-black" />
        <SharedTypography
          tag="p"
          variant="body-extra-medium"
          weight="medium"
          :label="'Make Project OTP'"
        />
      </div>
      <ElForm
        :ref="useOTPProject.formRef"
        :model="useOTPProject.form"
        :rules="useOTPProject.formRules.value"
      >
        <ElFormItem prop="name">
          <SharedInput
            v-model="useOTPProject.form.value.name"
            label="Name"
            placeholder="Name"
          />
        </ElFormItem>

        <ElFormItem prop="senderId">
          <SharedSelect
            v-model="useOTPProject.form.value.senderId"
            :items="senderOptions"
            label="Sender ID"
            placeholder="Select sender"
          />
        </ElFormItem>

        <ElFormItem prop="countryCodeUid">
          <SharedSelect
            :items="countryCodeOptions"
            v-model="useOTPProject.form.value.countryCodeUid"
            label="Country Code"
            placeholder="Select country code"
          />
        </ElFormItem>

        <ElFormItem prop="description">
          <SharedInput
            v-model="useOTPProject.form.value.description"
            label="Description"
            placeholder="Description..."
          />
        </ElFormItem>

        <ElFormItem prop="otpLength">
          <SharedSelect
            v-model="useOTPProject.form.value.otpLength"
            :items="otpLengthOptions"
            label="Length of OTP"
            placeholder="Select length"
          />
        </ElFormItem>

        <ElFormItem prop="expirationPeriod">
          <SharedSelect
            v-model="useOTPProject.form.value.expirationPeriod"
            :items="expirationPeriodOptions"
            label="Expiration Period"
            placeholder="Select expiration period"
          />
        </ElFormItem>

        <ElFormItem prop="refCodeLength">
          <SharedSelect
            v-model="useOTPProject.form.value.refCodeLength"
            :items="refCodeLengthOptions"
            label="Length of Ref Code"
            placeholder="Select length"
          />
        </ElFormItem>

        <div class="pb-3">
          <SharedTypography tag="p" variant="body-small" label="Template" />
          <el-radio-group
            class="flex"
            v-model="useOTPProject.form.value.isDefault"
          >
            <el-radio :value="true" label="Default Template" />
            <el-radio :value="false" label="Customize Template" />
          </el-radio-group>
        </div>

        <div v-show="useOTPProject.form.value.isDefault">
          <div class="flex justify-between mb-1">
            <SharedTypography
              tag="p"
              variant="body-small"
              label="Template Message"
            />
            <SharedTypography
              tag="p"
              variant="body-small"
              class="text-secondary-600"
              :label="`${messageCount.length} Characters | ${messageCount.messages} Credit`"
            />
          </div>
          <ElFormItem prop="message">
            <SharedSelect
              v-model="useOTPProject.form.value.message"
              :items="templateOptions"
              placeholder="Select template"
            />
          </ElFormItem>
        </div>

        <div
          v-show="!useOTPProject.form.value.isDefault"
          class="space-y-3 mb-3"
        >
          <div class="flex justify-between items-center">
            <SharedTypography tag="p" variant="body-small" :label="'Message'" />
            <SharedTypography
              tag="p"
              variant="body-small"
              class="text-secondary-600"
              :label="`${messageCount.length} Characters | ${messageCount.messages} Credit`"
            />
          </div>

          <div class="inline-flex">
            <SharedButton
              v-for="(fill, index) in autoFills"
              :key="index"
              variants="outline"
              @click="handleAutoFillClick(fill.value)"
            >
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="fill.label"
              />
            </SharedButton>
          </div>

          <ElFormItem prop="message">
            <ElInput
              type="textarea"
              v-model="useOTPProject.form.value.message"
              :autosize="{ minRows: 8 }"
              placeholder="Enter a message..."
            />
          </ElFormItem>
        </div>

        <ElFormItem>
          <SharedInputTag
            :label="'IP Whitelist'"
            v-model="useOTPProject.form.value.ipWhiteList"
            clearable
            placeholder="IP Whitelist v4/v6"
          />
        </ElFormItem>

        <div class="flex justify-end mt-6">
          <ElButton
            type="primary"
            class="!bg-primary-400 !h-[40px]"
            @click="handleSaveClick"
          >
            <div class="flex justify-center items-center gap-2">
              <IconsSave class="mb-0.5" />
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="'Save Template'"
              />
            </div>
          </ElButton>
        </div>
      </ElForm>
    </SharedPanel>

    <SharedMessageDemo :message="useOTPProject.form.value.message" />
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import PaperAirplane from "~/components/icons/PaperAirplane.vue";
import { useCountryComposable } from "~/composables/country/use.country.composable";
import useOtpProjectComposable from "~/composables/otp-project/use.otp.project.composable";
import useSendingComposable from "~/composables/sending/use.sending.composable";
import { SmsCounter } from "~/helpers/sms";

const alertDialogStore = useAlertDialogStore();
const useOTPProject = useOtpProjectComposable();
const useSenderId = useSendingComposable();
const { countryCodeOptions } = await useCountryComposable();
const { count } = SmsCounter;
const router = useRouter();
const route = useRoute();

const uid = route.query.uid as string;
const isUpdate = uid ? true : false;

if (isUpdate) {
  await useOTPProject.getById(uid as string);
  useOTPProject.setForm(useOTPProject.otpProject.value);
}

const templateOptions = [
  {
    label: "Your OTP is {otp} (Ref: {ref}) valid for {valid} minute.",
    value: "Your OTP is {otp} (Ref: {ref}) valid for {valid} minute.",
  },
  {
    label:
      "Your One Time Password (OTP) is {otp}. Reference Number ({ref}) Use it to Complete youy transaction in {valid} minutes. Thank you.",
    value:
      "Your One Time Password (OTP) is {otp}. Reference Number ({ref}) Use it to Complete youy transaction in {valid} minutes. Thank you.",
  },
  {
    label:
      "លេខកូដផ្ទៀងផ្ទាត់របស់អ្នកគឺ {otp} (លេខយោង: {ref}) មានសុពលភាព {valid} នាទី។",
    value:
      "លេខកូដផ្ទៀងផ្ទាត់របស់អ្នកគឺ {otp} (លេខយោង: {ref}) មានសុពលភាព {valid} នាទី។",
  },
  {
    label:
      "លេខកូដផ្ទៀងផ្ទាត់របស់អ្នក (OTP) គឺ {otp}។ លេខយោង ({ref}) ប្រើវាដើម្បីបញ្ចប់ប្រតិបត្តិការរបស់អ្នកក្នុងរយៈពេល {valid} នាទី។ សូមអរគុណ។",
    value:
      "លេខកូដផ្ទៀងផ្ទាត់របស់អ្នក (OTP) គឺ {otp}។ លេខយោង ({ref}) ប្រើវាដើម្បីបញ្ចប់ប្រតិបត្តិការរបស់អ្នកក្នុងរយៈពេល {valid} នាទី។ សូមអរគុណ។",
  },
];

const autoFills = [
  {
    label: "OTP",
    value: "{otp}",
  },
  {
    label: "Ref",
    value: "{ref}",
  },
  {
    label: "Valid",
    value: "{valid}",
  },
];

const otpLengthOptions = generateOptions(4, 8);
const expirationPeriodOptions = generateOptions(5, 30);
const refCodeLengthOptions = generateOptions(4, 6);

const messageCount = computed(() => count(useOTPProject.form.value.message));

const senderOptions = computed(() =>
  useSenderId.senders.value.items.map((sender) => ({
    label: sender.sender_id,
    value: sender.sender_id,
  }))
);

const handleAutoFillClick = (value: string) => {
  useOTPProject.form.value.message = useOTPProject.form.value.message.concat(
    " ",
    value
  );
};

const handleSaveClick = async () => {
  if (!useOTPProject.formRef.value) return;

  await useOTPProject.formRef.value.validate(async (valid, fields) => {
    if (!valid) {
      return;
    }

    alertDialogStore.variants = "unsaved-changes";
    alertDialogStore.isAlertDialogOpen = true;
    alertDialogStore.confirmBtnLabel = "Save";
    alertDialogStore.header.title = "Make OTP Project";
    alertDialogStore.header.icon = PaperAirplane;
    alertDialogStore.description = "Are you to save this OTP project?";

    alertDialogStore.onConfirm = async () => {
      isUpdate ? await useOTPProject.update(uid) : await useOTPProject.create();
      router.push("/sms/otp");
    };
  });
};

const handleBackClick = () => {
  router.push("/sms/otp");
};

function generateOptions(start: number, end: number) {
  return Array.from({ length: end - start + 1 }, (_, i) => ({
    label: (i + start).toString(),
    value: (i + start).toString(),
  }));
}

useSenderId.query.value.limit = 0;
useSenderId.query.value.category = ["MKT"];
useSenderId.query.value.status = ["ACTIVE"];
await useSenderId.get();

watch(
  () => useOTPProject.form.value.isDefault,
  () => {
    useOTPProject.form.value.message = "";
  }
);
</script>
