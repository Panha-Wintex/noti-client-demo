<template>
  <div class="pt-4">
    <shared-typography tag="h1" variant="headline-6" weight="semibold" :label="$t('create_new_account')" />
    <shared-typography tag="p" variant="body-small" :label="$t('sign_up_and_start_your_free_trail')"
      class="text-secondary-500" />
  </div>

  <AuthSignUpForm />

  <div class="pb-4">
    <AuthSocialLogin />

    <div class="flex justify-center pt-3 items-center gap-1">
      <shared-typography tag="p" variant="body-small" :label="$t('dont_have_an_account')"
        class="text-secondary-500" />
      <NuxtLink :to='localePath("/")'>
        <shared-typography tag="p" variant="body-small" :label="$t('sign_in')"
          class="text-primary cursor-pointer hover:underline" />
      </NuxtLink>
    </div>
  </div>
</template>


<script setup lang="ts">

definePageMeta({
  layout: 'auth'
})
const localePath = useLocalePath();
</script>