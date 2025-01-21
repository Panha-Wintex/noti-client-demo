<template>
  <ElForm :ref="useSignup.formRef" :model="useSignup.form" :rules="useSignup.formRules.value">
    <el-form-item prop="username">
      <SharedInput v-model="useSignup.form.value.username" label="Username"/>
    </el-form-item>
    <el-form-item prop="email">
      <SharedInput v-model="useSignup.form.value.email" label="Email Address"
        placeholder="oliverjack@droitlab.com"  :prefixIcon="Mail"/>
    </el-form-item>
    <el-form-item prop="phone">
      <SharedPhoneInput v-model="useSignup.form.value.phone" v-model:select="useSignup.form.value.country" label="Phone Number"/>
    </el-form-item>
    <el-form-item prop="password">
      <SharedInput v-model="useSignup.form.value.password" type="password" label="Password" :prefixIcon="Lock" showPassword />
    </el-form-item>
    <el-form-item prop="confirmPassword">
      <SharedInput v-model="useSignup.form.value.confirmPassword" type="password" label="Confirm Password" :prefixIcon="Lock" showPassword />
    </el-form-item>
    <el-form-item prop="referralCode">
      <SharedInput v-model="useSignup.form.value.referralCode" label="Referral Code (Optional)" :prefixIcon="GiftBox"/>
    </el-form-item>
    <NuxtLink>
      <shared-typography tag="span" variant="body-small" :label="'Forgot Password?'"
        class="text-primary cursor-pointer hover:underline" />
    </NuxtLink>
    <el-form-item class="pt-2">
      <ElButton type="primary" class="!bg-primary w-full" @click="useSignup.signUp">
        <shared-typography tag="p" weight="semibold" variant="body-small" :label="'Register'" />
      </ElButton>
    </el-form-item>
  </ElForm>
</template>

<script setup lang="ts">
import Lock from '~/components/icons/Lock.vue';
import useSignupComposable from '~/composables/auth/use.signup.composable';
import GiftBox from '../icons/GiftBox.vue';
import Mail from '../icons/Mail.vue';

const useSignup = useSignupComposable()

</script>
