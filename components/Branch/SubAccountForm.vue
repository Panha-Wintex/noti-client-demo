<template>
  <div>
    <ElForm
      :ref="useCreateSubAccount.formRef"
      :model="useCreateSubAccount.form"
      :rules="useCreateSubAccount.formRules.value"
      class="grid grid-cols-2 gap-x-2"
    >
      <ElFormItem prop="fullName" class="col-span-2">
        <SharedInput
          :readonly="data?.uid"
          v-model="useCreateSubAccount.form.value.fullName"
          :label="$t('full_name')"
          :placeholder="$t('full_name_placeholder')"
        />
      </ElFormItem>

      <!-- Email -->
      <ElFormItem prop="email" class="col-span-2">
        <SharedInput
          :readonly="data?.uid"
          v-model="useCreateSubAccount.form.value.email"
          :label="$t('email')"
          :placeholder="$t('email_placeholder')"
        />
      </ElFormItem>

        <!-- Password -->
        <ElFormItem v-if="!data?.uid" prop="password">
          <SharedInput
            :readonly="data?.uid"
            v-model="useCreateSubAccount.form.value.password"
            type="password"
            :label="$t('password')"
            :placeholder="$t('password')"
          />
        </ElFormItem>

        <!-- confirmPassword -->
        <ElFormItem v-if="!data?.uid" prop="confirmPassword">
          <SharedInput
            :readonly="data?.uid"
            v-model="useCreateSubAccount.form.value.confirmPassword"
            type="password"
            :label="$t('confirm_password')"
            :placeholder="$t('confirm_password')"
          />
        </ElFormItem>

      <!-- group_name -->
      <ElFormItem prop="group_name" class="col-span-2">
        <SharedInput
          :readonly="data?.uid"
          v-model="useCreateSubAccount.form.value.group_name"
          :label="$t('group')"
          :placeholder="$t('group_placeholder')"
        />
      </ElFormItem>

      <!-- Phone Number -->
      <ElFormItem prop="phone" class="col-span-2">
        <SharedPhoneInput
          :readonly="data?.uid"
          :disabled-country-selection="data?.uid ? true : false"
          v-model:select-country-uid="useCreateSubAccount.form.value.country_code_uid"
          v-model="useCreateSubAccount.form.value.phone"
          :default-countries="[{...data?.sub_account.country_code}] as CountryDTO[]"
          :label="$t('phone')"
          placeholder="0XXXXXXXXXX"
          @keydown="handlePhoneKeydown"
        />
      </ElFormItem>

      <div v-if="!data?.uid" class="flex flex-col-reverse md:flex-row gap-2 pt-2 col-span-2">
        <div class="md:w-full">
          <SharedButton
            @click="handleCancelClick"
            variants="outline"
            class="!text-secondary-600 !border-secondary-600"
          >
            <SharedTypography
              tag="p"
              variant="body-small"
              :label="$t('cancel')"
            />
          </SharedButton>
        </div>
        <div class="md:w-full">
          <ElFormItem>
            <SharedButton
              type="primary"
              :loading="loading"
              :disabled="loading"
              @click="handleConfirmClick"
            >
              <SharedTypography
                tag="p"
                variant="body-small"
                type="primary"
                :label="`${data?.uid ? $t('update_now') : $t('create_now')}`"
              />
            </SharedButton>
          </ElFormItem>
        </div>
      </div>
    </ElForm>
  </div>
</template>

<script setup lang="ts">
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import useCreateSubAccountComposable from "~/composables/subaccount/use.create.sub.account.composable";
import { MAXIMUM_RECEIVER } from "~/utils/constants/sms.constant";
import type { IGetSubAccount } from "~/types/dto/subaccount";
import type { CountryDTO } from "~/types/dto/country/country.dto";

interface Props {
  data?: IGetSubAccount;
}

interface EmitEvents {
  (e: "success"): void;
}

const emit = defineEmits<EmitEvents>();
const { data } = defineProps<Props>();

const useCreateSubAccount = useCreateSubAccountComposable()
const dialogStore = useDialogStore();
const { isDialogOpen } = storeToRefs(dialogStore);
const delimiterPattern = /[,|. ]/;
const loading = ref<boolean>(false);

if (data?.uid) {
  useCreateSubAccount.setForm(data);
}

const handlePhoneKeydown = (e: KeyboardEvent) => {
  const value = useCreateSubAccount.form.value.phone || "";
  const parts = value.split(/[,|. ]+/).filter((p) => p.trim().length > 0);

  const isDelimiter = delimiterPattern.test(e.key);

  if (parts.length >= MAXIMUM_RECEIVER && isDelimiter) {
    e.preventDefault();
  }
};

const handleConfirmClick = useDebounceFn(async () => {
  loading.value = true
  await useCreateSubAccount.create(() => emit("success"));
  loading.value = false
}, DEFAULT_DEBOUNCE_MS);

const handleCancelClick = () => {
  isDialogOpen.value = false;
};
</script>
