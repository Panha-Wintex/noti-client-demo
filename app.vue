<template>
  <NuxtLoadingIndicator 
  color="linear-gradient(to right, rgba(var(--primary-200)),rgba(var(--primary-300)))"/>
  <NuxtLayout>
    <SharedDialog/>
    <SharedAlertDialog/>
    <NuxtPage />
  </NuxtLayout>
</template>
