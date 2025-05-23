<template>
  <!-- <NuxtLoadingIndicator
    color="linear-gradient(to right, rgba(var(--primary-300)),rgba(var(--primary-400)))"
  /> -->
  <NuxtLayout>
    <SharedDialog />
    <SharedAlertDialog />
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
import { useWebConfigComposable } from './composables/web-config/use.web.config.composable';

const { config } = await useWebConfigComposable()
const { isLoading } = useLoadingIndicator()

useHead({
  link: [
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      href: config.favicon
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: config.favicon
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '48x48',
      href: config.favicon
    },
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: config.favicon
    },
    {
      rel: 'icon',
      type: 'image/svg+xml',
      href: config.favicon
    },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: config.favicon
    }
  ]
})


</script>
