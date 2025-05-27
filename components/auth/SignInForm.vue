<template>
  <ElForm
    :ref="useSignin.formRef"
    :model="useSignin.form"
    :rules="useSignin.formRules.value"
  >
    <el-form-item prop="email">
      <SharedInput
        v-model="useSignin.form.value.email"
        :label="t('email_phone_number')"
        placeholder="oliverjack@droitlab.com"
        :prefixIcon="User"
      />
    </el-form-item>
    <el-form-item prop="password">
      <SharedInput
        v-model="useSignin.form.value.password"
        type="password"
        :label="t('password')"
        placeholder="* * * * * *"
        :prefixIcon="Lock"
        showPassword
      />
    </el-form-item>
    <NuxtLink>
      <shared-typography
        tag="span"
        variant="body-small"
        :label="t('forgot_password')"
        class="text-primary cursor-pointer hover:underline"
      />
    </NuxtLink>
    <el-form-item class="pt-2">
      <ElButton
        type="primary"
        class="!bg-primary-300 w-full !h-[48px]"
        @click="useSignin.signIn"
      >
        <shared-typography
          class="!py-10"
          tag="span"
          variant="body-medium"
          :label="t('log_in')"
        />
      </ElButton>
    </el-form-item>
  </ElForm>
</template>

<script setup lang="ts">
import Lock from "~/components/icons/Lock.vue";
import User from "~/components/icons/User.vue";
import useSigninComposable from "~/composables/auth/use.signin.composable";
import { useWebConfigComposable } from "~/composables/web-config/use.web.config.composable";

const { config } = await useWebConfigComposable();
const useSignin = useSigninComposable();
const { t } = useI18n();

useSignin.brand_key.value = config.brand_key;
</script>
