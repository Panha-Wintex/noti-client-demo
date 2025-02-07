<template>
  <div
    class="w-screen h-full lg:flex lg:absolute lg:w-screen lg:h-screen bg-white dark:bg-slate-500"
  />
</template>

<script setup lang="ts">
import useSignInComposable from "~/composables/auth/use.google.signin.composable";

definePageMeta({ layout: "auth", middleware: ["auth"] });

const route = useRoute();
const { t } = useI18n();
useHead({ title: t("sign_in") });

const useSignIn = useSignInComposable();
useSignIn.form.value.clientId = route.query.client_id as string;
await useSignIn.signIn();
</script>
