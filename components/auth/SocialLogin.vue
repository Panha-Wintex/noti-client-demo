<template>
  <div class="flex items-center pb-7">
    <div class="flex-grow h-px bg-gray-300"></div>
    <span class="px-1 space-x-2">
      <shared-typography tag="span" variant="body-small" weight="semibold" :label="t('or')" class="text-secondary-500" />
      <shared-typography tag="span" variant="body-small" :label="t('continue_with_social_account')"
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
import useSigninComposable from '~/composables/auth/use.signin.composable';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const useSignin = useSigninComposable()
</script>
