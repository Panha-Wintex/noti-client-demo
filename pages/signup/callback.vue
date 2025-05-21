<template>
  <div class="pt-4">
    <shared-typography tag="h1" variant="headline-6" weight="semibold" :label="$t('create_new_account')"/>
    <shared-typography tag="p" variant="body-small" :label="$t('sign_up_and_start_your_free_trail')"
      class="text-secondary-500" />
  </div>

  <AuthSocialSignUpForm/>

</template>

<script setup lang="ts">
definePageMeta({ layout: "auth" });

const { t } = useI18n();
useHead({ title: t("sign_in") });

</script>