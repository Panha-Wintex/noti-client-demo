<template>
  <div class="pt-4">
    <shared-typography
      tag="h1"
      variant="headline-6"
      weight="semibold"
      :label="$t('create_new_account')"
    />
  </div>

  <ElForm
    :ref="useSignup.formRef"
    :model="useSignup.form.value.fields"
    :rules="useSignup.form.value.rules"
  >
    <el-form-item prop="username">
      <SharedInput
        v-model="useSignup.form.value.fields.username"
        :label="t('username')"
        :disable="true"
      />
    </el-form-item>
    <el-form-item prop="email">
      <SharedInput
        v-model="useSignup.form.value.fields.email"
        :label="t('email_address')"
        placeholder="oliverjack@droitlab.com"
        :prefixIcon="Mail"
        :disable="true"
      />
    </el-form-item>
    <el-form-item prop="phone">
      <SharedPhoneInput
        v-model="useSignup.form.value.fields.phone"
        v-model:select="useSignup.form.value.fields.country"
        :label="t('phone_number')"
      />
    </el-form-item>
    <el-form-item prop="password">
      <SharedInput
        v-model="useSignup.form.value.fields.password"
        type="password"
        :label="t('password')"
        :prefixIcon="Lock"
        showPassword
      />
    </el-form-item>
    <el-form-item prop="confirmPassword">
      <SharedInput
        v-model="useSignup.form.value.fields.confirmPassword"
        type="password"
        :label="t('confirm_password')"
        :prefixIcon="Lock"
        showPassword
      />
    </el-form-item>
    <el-form-item prop="type">
      <SharedSelect
        v-model="useSignup.form.value.fields.type"
        :label="t('member_type')"
        size="large"
        :placeholder="t('member_type')"
        :items="MEMBER_TYPE"
      />
    </el-form-item>
    <el-form-item prop="referralCode">
      <SharedInput
        v-model="useSignup.form.value.fields.referralCode"
        :label="t('referral_code')"
        :prefixIcon="GiftBox"
      />
    </el-form-item>
    <el-form-item class="pt-2">
      <ElButton
        type="primary"
        class="!bg-primary-300 w-full !h-[48px]"
        @click="useSignup.signUp"
        :loading="useSignup.status.value == 'loading'"
      >
        <shared-typography
          tag="p"
          variant="body-medium"
          :label="t('register')"
        />
      </ElButton>
    </el-form-item>
  </ElForm>
</template>

<script setup lang="ts">
definePageMeta({
  layout: "auth",
});

import Lock from "~/components/icons/Lock.vue";
import useSignupComposable from "~/composables/auth/use.signup.composable";
import GiftBox from "~/components/icons/GiftBox.vue";
import Mail from "~/components/icons/Mail.vue";
import { MEMBER_TYPE } from "~/utils/constants/member-type.constant";
import { useI18n } from "vue-i18n";
import { useWebConfigComposable } from "~/composables/web-config/use.web.config.composable";

const { t } = useI18n();
const { config } = await useWebConfigComposable();
const route = useRoute();
const localePath = useLocalePath();

if (!route.query.email || !route.query.fullname) {
  await navigateTo(localePath(`/`), {
    external: true,
  });
}

const useSignup = useSignupComposable();
useSignup.brand_key.value = config.brand_key;
useSignup.form.value.fields.email = route.query.email as string;
useSignup.form.value.fields.username = route.query.fullname as string;
</script>
