<template>
  <div>
    <shared-typography tag="h1" variant="headline-6" weight="semibold" :label="'Log in to your account'" />
    <shared-typography tag="p" variant="body-small" :label="'Welcome! Please enter your details.'"
      class="text-secondary-500" />
  </div>

  <AuthSignInForm />

  <div>
    <AuthSocialLogin />
    
    <div class="flex justify-center pt-3 items-center gap-1">
      <shared-typography tag="p" variant="body-small" :label="`Don't you have an account ?`"
        class="text-secondary-500" />
      <NuxtLink to='/signup'>
        <shared-typography tag="p" variant="body-small" :label="'Sign up'"
          class="text-primary cursor-pointer hover:underline" />
      </NuxtLink>
    </div>
  </div>
</template>


<script setup lang="ts">

definePageMeta({
  layout: 'auth',
})

</script>