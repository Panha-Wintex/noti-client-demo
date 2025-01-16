<template>
  <div class="grid md:grid-cols-2 min-h-screen overflow-hidden">
    <div class="relative hidden md:flex justify-center items-center bg-primary w-full">
      <div
        class="absolute -top-[255px] z-0 right-4 w-[300px] h-[300px] rounded-full bg-transparent ring-[95px] ring-white/10" />
      <div class="absolute -top-[180px] z-10 right-[200px] bg-primary/90 w-[300px] h-[300px] rounded-full blur-2xl" />
      <div
        class="absolute -bottom-[270px] z-0 -left-[40px] w-[300px] h-[300px] rounded-full bg-transparent ring-[95px] ring-white/10" />
      <div
        class="absolute -bottom-[180px] z-10 right-[200px] bg-primary/90 w-[300px] h-[300px] rounded-full blur-2xl" />
      <div class="flex flex-col gap-24 h-[700px] z-20 px-6 py-4">
        <div class="flex gap-2 items-center">
          <IconsSMS2Fly class=""/>
          <shared-typography tag="h1" variant="headline-6" weight="semibold" class="text-white" :label="'SMS2FLY'" />
        </div>
        <div>
          <img src="/images/dashboard.png" alt="dashboard" class="w-[555px] object-contain" />
        </div>
        <div>
          <shared-typography tag="h1" variant="headline-6" weight="semibold" class="text-white"
            :label="'Welcome Back !'" />
          <shared-typography tag="p" variant="body-medium" class="text-white"
            :label="'Watch your data grow from anywhere with remote analytics.'" />
        </div>
      </div>
    </div>
    <div class="bg-white flex justify-center items-center w-full text-black">
      <div class=" w-full px-10 md:w-[320px] md:px-0 space-y-7">
        <div class=" flex gap-2 items-center md:hidden">
          <IconsSMS2Fly />
          <shared-typography tag="h1" variant="headline-6" weight="semibold"  :label="'SMS2FLY'" />
        </div>
        <div>
          <shared-typography tag="h1" variant="headline-6" weight="semibold" :label="'Log in to your account'" />
          <shared-typography tag="p" variant="body-small" :label="'Welcome! Please enter your details.'"
            class="text-secondary-500" />
        </div>
        <ElForm ref="formRef" :model="form" :rules="formRules">
          <el-form-item prop="email">
            <SharedInput v-model="form.email" label="Email / Phone number" placeholder="oliverjack@droitlab.com" :prefixIcon="User"/>
          </el-form-item>
          <el-form-item prop="password">
            <SharedInput v-model="form.password" type="password" label="Password" placeholder="* * * * * *" :prefixIcon="Lock" showPassword />
          </el-form-item>
          <NuxtLink>
            <shared-typography tag="span" variant="body-small" :label="'Forgot Password?'"
              class="text-primary cursor-pointer hover:underline" />
          </NuxtLink>
          <el-form-item class="pt-2">
            <ElButton type="primary" class="!bg-primary w-full" @click="onSubmit(formRef)">
              Log in
            </ElButton>
          </el-form-item>
        </ElForm>
        <div class="flex items-center">
          <div class="flex-grow h-px bg-gray-300"></div>
          <span class="px-1 space-x-2">
            <shared-typography tag="span" variant="body-small" weight="semibold" :label="'Or'"
              class="text-secondary-500" />
            <shared-typography tag="span" variant="body-small" :label="'Continue with social account'"
              class="text-secondary-500" />
          </span>
          <div class="flex-grow h-px bg-gray-300"></div>
        </div>
        <div>
          <div class="flex space-x-2">
            <div v-for="icon in socialIcons" :key="icon.name" class="flex-1">
              <ElButton class="w-full !py-4">
                <component :is="icon" class="w-5 h-5" />
              </ElButton>
            </div>
          </div>
          <div class="flex justify-center pt-3 items-center gap-1">
            <shared-typography tag="p" variant="body-small" :label="`Don't you have an account ?`"
              class="text-secondary-500" />
            <NuxtLink>
              <shared-typography tag="p" variant="body-small" :label="'Sign up'"
                class="text-primary cursor-pointer hover:underline" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import Google from '~/components/icons/Google.vue';
import Lock from '~/components/icons/Lock.vue';
import User from '~/components/icons/User.vue';

interface FormFields {
  email: string;
  password: string;
}

const socialIcons = [Google];
const form = reactive<FormFields>({
  email: '',
  password: ''
});
const formRef = ref<FormInstance>();
const formRules = reactive<FormRules<FormFields>>({
  email: [
    { required: true, min: 1, type: 'email', message: 'Please enter a valid email', trigger: 'blur' }
  ],
  password: [
    { required: true, min: 8, message: 'Password must be at least 8 characters', trigger: 'blur' }
  ]
});

const onSubmit = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  
  await formEl.validate((valid, fields) => {
    if (valid) {
      console.log('submit!', form);
    }
  });
};
</script>

<style scoped></style>