<template>
  <div>
    <shared-typography
      tag="h1"
      variant="headline-6"
      weight="semibold"
      :label="$t('login_to_your_account')"
    />
    <shared-typography
      tag="p"
      variant="body-small"
      :label="$t('welcome_please_enter_details')"
      class="text-secondary-500"
    />
    <shared-typography
      tag="h1"
      variant="headline-6"
      weight="semibold"
      :label="'Test New web'"
      class="text-red-500"
    />
  </div>

  <AuthSignInForm />

  <div>
    <AuthSocialLogin />

    <div class="flex justify-center pt-3 items-center gap-1">
      <shared-typography
        tag="p"
        variant="body-small"
        :label="$t('dont_have_an_account')"
        class="text-secondary-500"
      />
      <NuxtLink :to="localePath('/signup')">
        <shared-typography
          tag="p"
          variant="body-small"
          :label="$t('sign_up')"
          class="text-primary cursor-pointer hover:underline"
        />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: "auth",
});
const localePath = useLocalePath();
</script>
