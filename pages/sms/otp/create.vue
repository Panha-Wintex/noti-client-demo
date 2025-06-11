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
          :label="$t('make_project_otp')"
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
            :label="$t('sms.name')"
            :placeholder="$t('sms.name')"
          />
        </ElFormItem>

        <ElFormItem prop="senderId">
          <SharedSelect
            v-model="useOTPProject.form.value.senderId"
            :items="senderOptions"
            filterable
            remote
            reserve-keyword
            remote-show-suffix
            :remote-method="senderIdSelectRemoteMethod"
            :loading="selectLoading"
            :label="$t('menu.sender_id')"
            :placeholder="$t('sms.select_sender')"
          />
        </ElFormItem>

        <ElFormItem prop="countryCodeUid">
          <SharedSelect
            :items="useCountry.countryCodeOptions.value"
            v-model="useOTPProject.form.value.countryCodeUid"
            filterable
            remote
            reserve-keyword
            remote-show-suffix
            :remote-method="countrySelectRemoteMethod"
            :loading="selectLoading"
            :label="$t('country_code')"
            :placeholder="$t('select_country_code')"
          />
        </ElFormItem>

        <ElFormItem prop="description">
          <SharedInput
            v-model="useOTPProject.form.value.description"
            :label="$t('description')"
            :placeholder="`${$t('description')}...`"
          />
        </ElFormItem>

        <ElFormItem prop="otpLength">
          <SharedSelect
            v-model="useOTPProject.form.value.otpLength"
            :items="otpLengthOptions"
            :label="$t('length_of_otp')"
            :placeholder="$t('select_length')"
          />
        </ElFormItem>

        <ElFormItem prop="expirationPeriod">
          <SharedSelect
            v-model="useOTPProject.form.value.expirationPeriod"
            :items="expirationPeriodOptions"
            :label="$t('expiration_period')"
            :placeholder="$t('select_expiration_period')"
          />
        </ElFormItem>

        <ElFormItem prop="refCodeLength">
          <SharedSelect
            v-model="useOTPProject.form.value.refCodeLength"
            :items="refCodeLengthOptions"
            :label="$t('length_of_ref_code')"
            :placeholder="$t('select_length')"
          />
        </ElFormItem>

        <div class="pb-3">
          <SharedTypography
            tag="p"
            variant="body-small"
            :label="$t('sending.template')"
          />
          <el-radio-group
            class="flex"
            v-model="useOTPProject.form.value.isDefault"
          >
            <el-radio :value="true" :label="$t('default_template')" />
            <el-radio :value="false" :label="$t('customize_template')" />
          </el-radio-group>
        </div>

        <div v-show="useOTPProject.form.value.isDefault">
          <div class="flex justify-between mb-1">
            <SharedTypography
              tag="p"
              variant="body-small"
              :label="$t('template_message')"
            />
            <SharedTypography
              tag="p"
              variant="body-small"
              class="text-secondary-600"
              :label="`${messageCount.length} ${$t('character')} | ${
                messageCount.messages
              } ${$t('credit')}`"
            />
          </div>
          <ElFormItem prop="message">
            <SharedSelect
              v-model="useOTPProject.form.value.message"
              :items="templateOptions"
              :placeholder="$t('select_template')"
            />
          </ElFormItem>
        </div>

        <div
          v-show="!useOTPProject.form.value.isDefault"
          class="space-y-3 mb-3"
        >
          <div class="flex justify-between items-center">
            <SharedTypography
              tag="p"
              variant="body-small"
              :label="$t('sending.message')"
            />
            <SharedTypography
              tag="p"
              variant="body-small"
              class="text-secondary-600"
              :label="`${messageCount.length} ${$t('character')} | ${
                messageCount.messages
              } ${$t('credit')}`"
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
              :placeholder="$t('sms.enter_a_message')"
            />
          </ElFormItem>
        </div>

        <ElFormItem>
          <SharedInputTag
            :label="$t('ip_whitelist')"
            v-model="useOTPProject.form.value.ipWhiteList"
            clearable
            :placeholder="`${$t('ip_whitelist')} v4/v6`"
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
                :label="$t('save_template')"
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
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

const alertDialogStore = useAlertDialogStore();
const useOTPProject = useOtpProjectComposable();
const useSenderId = useSendingComposable();
const useCountry = useCountryComposable();
const { config } = useWebConfigStore()
const { count } = SmsCounter;
const router = useRouter();
const route = useRoute();
const localePath = useLocalePath();
const selectLoading = ref<boolean>(false);

const uid = route.query.uid as string;
const isUpdate = uid ? true : false;

if (isUpdate) {
  await useOTPProject.getById(uid as string);
  useOTPProject.setForm(useOTPProject.otpProject.value);
  useCountry.countries.value.push(useOTPProject.otpProject.value.country_code)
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
}, DEFAULT_DEBOUNCE_MS)

const generateOptions = (start: number, end: number) => {
  const options = [];
  for (let i = start; i <= end; i++) {
    options.push({ label: i.toString(), value: i.toString() });
  }
  return options;
};

const otpLengthOptions = generateOptions(4, 8);
const expirationPeriodOptions = generateOptions(5, 30);
const refCodeLengthOptions = generateOptions(4, 6);

const messageCount = computed(() => count(useOTPProject.form.value.message));

const senderOptions = computed(() =>
  (useSenderId.senders.value.items || []).map((sender) => ({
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
      router.push(localePath("/sms/otp"));
    };
  });
};

const handleBackClick = () => {
  router.push(localePath("/sms/otp"));
};

watch(
  () => useOTPProject.form.value.isDefault,
  () => {
    useOTPProject.form.value.message = "";
  }
);
</script>
