<template>
  <SharedPanel> </SharedPanel>
</template>
<script setup lang="ts">
import useGetOvervewComposable from "~/composables/report/use.overview.composable";

const route = useRoute();

const slug = route.params.slug;

const useGetOvervew = useGetOvervewComposable();
useGetOvervew.uid.value = slug as string;
await useGetOvervew.getData();
</script>
