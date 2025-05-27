<template>
  <ElForm
    :ref="useGoogleSignup.formRef"
    :model="useGoogleSignup.form.value.fields"
    :rules="useGoogleSignup.form.value.rules"
  >
    <el-form-item prop="member">
      <SharedSelect
        v-model="useGoogleSignup.form.value.fields.type"
        :label="t('member_type')"
        size="large"
        placeholder="Member type"
        :items="MEMBER_TYPE"
      />
    </el-form-item>

    <el-form-item prop="phone">
      <SharedPhoneInput
        :label="t('phone_number')"
        v-model="useGoogleSignup.form.value.fields.phone"
        v-model:selectCountryUid="useGoogleSignup.form.value.fields.countryUid!"
      />
    </el-form-item>

    <el-form-item class="pt-2">
      <ElButton
        type="primary"
        class="!bg-primary-300 w-full !h-[48px]"
        @click="useGoogleSignup.signUp"
      >
        <shared-typography
          tag="p"
          variant="body-medium"
          :label="$t('create_account')"
        />
      </ElButton>
    </el-form-item>
  </ElForm>
</template>

<script setup lang="ts">
import useGoogleClientComposable from "~/composables/auth/use.google.client.composable";
import useGoogleSignupComposable from "~/composables/auth/use.google.register.composable";
import { MEMBER_TYPE } from "~/utils/constants/member-type.constant";
import { useI18n } from "vue-i18n";

const route = useRoute();
const useGoogleSignup = useGoogleSignupComposable();
const { config } = useWebConfigStore()
const useGoogleClient = useGoogleClientComposable();
const { t } = useI18n();

useGoogleClient.googleAccessToken.value = route.query.client_id as string;
useGoogleSignup.clientId.value = route.query.client_id as string;
useGoogleSignup.brandKey.value = config?.brand_key as string;
// await useGoogleClient.getGoogleClient();
</script>
