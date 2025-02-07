<template>
  <ElForm 
    :ref="useGoogleSignup.formRef" 
    :model="useGoogleSignup.form.value.fields" 
    :rules="useGoogleSignup.form.value.rules"
  >
    <el-form-item prop="member">
      <SharedSelect 
        v-model="useGoogleSignup.form.value.fields.type" 
        label="Member Type" 
        size="large" 
        placeholder="Member type" 
        :items="MEMBER_TYPE"
      />
    </el-form-item>
    <el-form-item prop="phone">
      <SharedPhoneInput 
        v-model="useGoogleSignup.form.value.fields.phone" 
        label="Phone Number"
      />
    </el-form-item>

    <NuxtLink>
      <shared-typography tag="span" variant="body-small" :label="'Forgot Password?'"
        class="text-primary cursor-pointer hover:underline" />
    </NuxtLink>
    <el-form-item class="pt-2">
      <ElButton type="primary" class="!bg-primary-300 w-full !h-[48px]" @click="useGoogleSignup.signUp">
        <shared-typography tag="p" variant="body-medium" :label="'Register'" />
      </ElButton>
    </el-form-item>
  </ElForm>
</template>

<script setup lang="ts">
import useGoogleClientComposable from '~/composables/auth/use.google.client.composable';
import useGoogleSignupComposable from '~/composables/auth/use.google.register.composable';
import { MEMBER_TYPE } from '~/utils/constants/memeber-type.constant';
const route = useRoute()
const useGoogleSignup = useGoogleSignupComposable()
const { config } = useConfigStore()
const useGoogleClient = useGoogleClientComposable(route.query.client_id as string);

useGoogleSignup.clientId.value = route.query.client_id as string;
useGoogleSignup.brandKey.value = config.brand_key
await useGoogleClient.getGoogleClient();

</script>

