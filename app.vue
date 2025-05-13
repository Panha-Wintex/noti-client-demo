<template>
  <NuxtLoadingIndicator
    color="linear-gradient(to right, rgba(var(--primary-300)),rgba(var(--primary-400)))"
  />
  <NuxtLayout>
    <SharedDialog />
    <SharedAlertDialog />
    <NuxtPage />
  </NuxtLayout>
</template>
