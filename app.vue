<template>
  <ElConfigProvider :locale="epLocale">
    <NuxtLayout>
      <SharedDialog />
      <SharedAlertDialog />
      <NuxtPage />
    </NuxtLayout>
  </ElConfigProvider>
</template>

<script lang="ts" setup>
import { useWebConfigComposable } from "./composables/web-config/use.web.config.composable";
import { ElConfigProvider } from "element-plus";
import enLocale from "element-plus/es/locale/lang/en";
import thLocale from "element-plus/es/locale/lang/th";
import kmLocale from "element-plus/es/locale/lang/km";
import { useWebConfigStore } from "~/stores/web-config";

const { config, get } = useWebConfigComposable();
const webConfigStore = useWebConfigStore();
const { config: configStore } = storeToRefs(webConfigStore);

await get();
configStore.value = config.value;

const favicon = config.value?.favicon || "/favicon.ico";

const { locale } = useI18n();
const epLocale = ref(enLocale);

const localeMap: Record<string, any> = {
  en: enLocale,
  th: thLocale,
  km: kmLocale,
};

watch(
  locale,
  (newVal) => {
    epLocale.value = localeMap[newVal] || enLocale;
  },
  { immediate: true }
);

useHead({
  link: [
    {
      rel: "icon",
      type: "image/png",
      sizes: "16x16",
      href: favicon,
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "32x32",
      href: favicon,
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "48x48",
      href: favicon,
    },
    {
      rel: "icon",
      type: "image/x-icon",
      href: favicon,
    },
    {
      rel: "icon",
      type: "image/svg+xml",
      href: favicon,
    },
    {
      rel: "apple-touch-icon",
      sizes: "180x180",
      href: favicon,
    },
  ],
});
</script>
