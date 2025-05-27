import { watch } from "vue";
import en from "element-plus/es/locale/lang/en";
import th from "element-plus/es/locale/lang/th";
import km from "element-plus/es/locale/lang/km";
import dayjs from "dayjs";
import "dayjs/locale/th";
import "dayjs/locale/km";

export default defineNuxtPlugin((nuxtApp) => {
  /* Access i18n instance from nuxtApp instead of useI18n() */
  const i18n = nuxtApp.$i18n as any;
  const i18nLocale = i18n.locale as any;

  const localeMap: Record<string, any> = {
    en,
    th,
    km,
  };

  // initial setup
  const setLocale = (lang: string) => {
    const epLang = localeMap[lang] || en;
    // If you use a library/helper that exposes locale.use, call it here.
    // (epLang as any).use?.(epLang);
    // For languages unsupported by dayjs (e.g., km partially), fallback to en
    try {
      dayjs.locale(lang);
    } catch (e) {
      dayjs.locale("en");
    }
  };

  // apply on plugin init
  setLocale(i18nLocale.value ?? i18nLocale);

  // watch and react to i18n locale changes at runtime
  watch(i18nLocale, (newLocale: string) => {
    setLocale(newLocale);
  });
});
