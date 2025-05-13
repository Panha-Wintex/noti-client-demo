<template>
  <ElForm
    :ref="useSignup.formRef"
    :model="useSignup.form.value.fields"
    :rules="useSignup.form.value.rules"
  >
    <el-form-item prop="username">
      <SharedInput
        v-model="useSignup.form.value.fields.username"
        label="Username"
      />
    </el-form-item>
    <el-form-item prop="email">
      <SharedInput
        v-model="useSignup.form.value.fields.email"
        label="Email Address"
        placeholder="oliverjack@droitlab.com"
        :prefixIcon="Mail"
      />
    </el-form-item>
    <el-form-item prop="phone">
      <SharedPhoneInput
        v-model="useSignup.form.value.fields.phone"
        v-model:select="useSignup.form.value.fields.country"
        label="Phone Number"
      />
    </el-form-item>
    <el-form-item prop="password">
      <SharedInput
        v-model="useSignup.form.value.fields.password"
        type="password"
        label="Password"
        :prefixIcon="Lock"
        showPassword
      />
    </el-form-item>
    <el-form-item prop="confirmPassword">
      <SharedInput
        v-model="useSignup.form.value.fields.confirmPassword"
        type="password"
        label="Confirm Password"
        :prefixIcon="Lock"
        showPassword
      />
    </el-form-item>
    <el-form-item prop="type">
      <SharedSelect
        v-model="useSignup.form.value.fields.type"
        label="Member Type"
        size="large"
        placeholder="Member type"
        :items="MEMBER_TYPE"
      />
    </el-form-item>
    <el-form-item prop="referralCode">
      <SharedInput
        v-model="useSignup.form.value.fields.referralCode"
        label="Referral Code (Optional)"
        :prefixIcon="GiftBox"
      />
    </el-form-item>
    <el-form-item class="pt-2">
      <ElButton
        type="primary"
        class="!bg-primary-400 w-full !h-[48px]"
        @click="useSignup.signUp"
      >
        <shared-typography tag="p" variant="body-medium" :label="'Register'" />
      </ElButton>
    </el-form-item>
  </ElForm>
</template>

<script setup lang="ts">
import Lock from "~/components/icons/Lock.vue";
import useSignupComposable from "~/composables/auth/use.signup.composable";
import GiftBox from "../icons/GiftBox.vue";
import Mail from "../icons/Mail.vue";
import { MEMBER_TYPE } from "~/utils/constants/member-type.constant";

const useSignup = useSignupComposable();
</script>
