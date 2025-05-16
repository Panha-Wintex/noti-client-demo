<template>
  <div
    class="w-screen h-full lg:flex lg:absolute lg:w-screen lg:h-screen bg-white dark:bg-slate-500"
  />
</template>

<script setup lang="ts">
import useGoogleSignInComposable from "~/composables/auth/use.google.signin.composable";
import { useWebConfigComposable } from "~/composables/web-config/use.web.config.composable";

definePageMeta({ layout: "auth" });

const route = useRoute();
const { config } = await useWebConfigComposable()
const useGoogleSignIn = useGoogleSignInComposable();

useGoogleSignIn.clientId.value = route.query.client_id as string;
useGoogleSignIn.brand_key.value = config.brand_key as string;
await useGoogleSignIn.signIn();
</script>
