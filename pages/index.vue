<template>
  <div class="grid grid-cols-2 min-h-screen overflow-hidden">
    <div class="relative bg-primary flex justify-center items-center w-full">
      <div
        class="absolute -top-[255px] z-0 right-4 w-[300px] h-[300px] rounded-full bg-transparent ring-[95px] ring-white/10" />
      <div class="absolute -top-[180px] z-10 right-[200px] bg-primary/90 w-[300px] h-[300px] rounded-full blur-2xl" />

      <div
        class="absolute -bottom-[270px] z-0 -left-[40px] w-[300px] h-[300px] rounded-full bg-transparent ring-[95px] ring-white/10" />
      <div
        class="absolute -bottom-[180px] z-10 right-[200px] bg-primary/90 w-[300px] h-[300px] rounded-full blur-2xl" />
      <div class="flex flex-col gap-24 h-[700px] z-20">
        <div class="flex gap-2 items-center">
          <IconsSMS2Fly />
          <shared-typography tag="h1" variant="headline-6" weight="semibold" class="text-white" :label="'SMS2FLY'" />
        </div>
        <div>
          <NuxtImg src="/images/dashboard.png" alt="dashboard" class="w-[555px] object-contain" />
        </div>

        <div>
          <shared-typography tag="h1" variant="headline-6" weight="semibold" class="text-white"
            :label="'Welcome Back !'" />
          <shared-typography tag="p" variant="body-medium" class="text-white"
            :label="'Watch your data grow from anywhere with remote analytics.'" />
        </div>

      </div>

    </div>
    <div class="bg-white  flex justify-center items-center w-full text-black">
      <div class="w-[320px] space-y-7">
        <div>
          <shared-typography tag="h1" variant="headline-6" weight="semibold" :label="'Log in to your account'" />
          <shared-typography tag="p" variant="body-small" :label="'Welcome! Please enter your details.'"
            class="text-secondary-500" />
        </div>

        <div class="space-y-4">
          <SharedInput label="Email / Phone number" :prefixIcon="User" />
          <SharedInput type="password" label="Password" :prefixIcon="Lock" showPassword />
          <NuxtLink>
            <shared-typography tag="span" variant="body-small" :label="'Forgot Password?'"
              class="text-primary cursor-pointer hover:underline" />
          </NuxtLink>
          <div>
            <ElButton type="primary" class="!bg-primary w-full">Log in</ElButton>
          </div>
        </div>

        <div class="flex items-center">
          <div class="flex-grow h-px bg-gray-300"></div>
          <span class="px-1 space-x-2">
            <shared-typography tag="span" variant="body-small" weight="semibold" :label="'Or'"
              class="text-secondary-500" />
            <shared-typography tag="span" variant="body-small" :label="'Continue with social account'"
              class="text-secondary-500" />
          </span>
          <div class="flex-grow h-px  bg-gray-300"></div>
        </div>

        <div>
          <div class="flex space-x-2">
            <div class="flex-1">
              <ElButton class="w-full !py-4">
                <Google class="w-5 h-5" />
              </ElButton>
            </div>
            <div class="flex-1">
              <ElButton class="w-full !py-4">
                <FaceBook class="w-5 h-5" />
              </ElButton>
            </div>
            <div class="flex-1">
              <ElButton class="w-full !py-4">
                <Line class="w-5 h-5" />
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
import FaceBook from '~/components/icons/FaceBook.vue';
import Google from '~/components/icons/Google.vue';
import Line from '~/components/icons/Line.vue';
import Lock from '~/components/icons/Lock.vue';
import User from '~/components/icons/User.vue';


const input = ref()
</script>

<style scoped></style>