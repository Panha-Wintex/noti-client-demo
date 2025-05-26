<template>
  <NuxtLayout>
    <SharedDialog />
    <SharedAlertDialog />
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
import { useWebConfigComposable } from './composables/web-config/use.web.config.composable';

const { config, get } = useWebConfigComposable()
const webConfigStore = useWebConfigStore()
const { config: configStore } = storeToRefs(webConfigStore)

await get()
configStore.value = config.value

const favicon = config.value?.favicon || '/favicon.ico'

useHead({
  link: [
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      href: favicon
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: favicon
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '48x48',
      href: favicon
    },
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: favicon
    },
    {
      rel: 'icon',
      type: 'image/svg+xml',
      href: favicon
    },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: favicon
    }
  ]
})



</script>
