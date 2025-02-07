<template>
  <div class="flex items-center pb-7">
    <div class="flex-grow h-px bg-gray-300"></div>
    <span class="px-1 space-x-2">
      <shared-typography tag="span" variant="body-small" weight="semibold" :label="'Or'" class="text-secondary-500" />
      <shared-typography tag="span" variant="body-small" :label="'Continue with social account'"
        class="text-secondary-500" />
    </span>
    <div class="flex-grow h-px bg-gray-300"></div>
  </div>
  <div>
    <div class="flex space-x-2">
      <div v-for="(social, index) in useSignin.socials" :key="index" class="flex-1">
        <ElButton class="w-full !h-[48px]" @click="social.handleClick">
          <component :is="social.icon" class="w-5 h-5" />
        </ElButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import useAuthGoogleComposable from '~/composables/auth/use.auth.google.composable';
import useSigninComposable from '~/composables/auth/use.signin.composable';

const useSignin = useSigninComposable()

</script>
