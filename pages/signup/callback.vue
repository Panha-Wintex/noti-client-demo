<template>
  <div class="pt-4">
    <shared-typography tag="h1" variant="headline-6" weight="semibold" :label="'Create a new account'" />
    <shared-typography tag="p" variant="body-small" :label="'Sign up and start your free trail.'"
      class="text-secondary-500" />
  </div>

  <AuthSocialSignUpForm/>

  <div class="pb-4">

    <div class="flex justify-center pt-3 items-center gap-1">
      <shared-typography tag="p" variant="body-small" :label="`Don't you have an account ?`"
        class="text-secondary-500" />
      <NuxtLink to='/'>
        <shared-typography tag="p" variant="body-small" :label="'Sign in'"
          class="text-primary cursor-pointer hover:underline" />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import useGoogleClientComposible from '~/composables/auth/use.google.client.composable';

definePageMeta({ layout: "auth", middleware: ["auth"] });

const route = useRoute();
const { t } = useI18n();
useHead({ title: t("sign_un") });

// const useGoogleClient = useGoogleClientComposible(
//   route.query.client_id as string
// );
// await useGoogleClient.getGoogleClient();


</script>