<template>
  <div class="pt-4">
    <shared-typography tag="h1" variant="headline-6" weight="semibold" :label="'Create a new account'" />
    <shared-typography tag="p" variant="body-small" :label="'Sign up and start your free trail.'"
      class="text-secondary-500" />
  </div>

  <AuthSocialSignUpForm/>
  
</template>

<script setup lang="ts">
definePageMeta({ layout: "auth", middleware: ["auth"] });

const { t } = useI18n();
useHead({ title: t("sign_un") });

</script>