export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  ssr: false,
  nitro: {
    preset: "cloudflare-pages",
  },
  modules: ["@nuxtjs/i18n", "@element-plus/nuxt", "@pinia/nuxt"],
  runtimeConfig: {
    public: {
      api: process.env.NUXT_PUBLIC_API_URL,
      domain: process.env.NUXT_PUBLIC_DOMAIN,
      currencyUnit: process.env.NUXT_PUBLIC_CURRENCY_UNIT,
    },
  },
  i18n: {
    locales: [
      {
        code: "en",
        file: "locales/en.json",
        name: "English",
      },
      {
        code: "kh",
        file: "locales/kh.json",
        name: "ភាសាខ្មែរ",
      },
    ],
    defaultLocale: "en",
    lazy: true,
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "lang",
      alwaysRedirect: true,
      fallbackLocale: "en",
    },
  },
  elementPlus: {
    /** Options */
  },
  css: [
    "~/assets/css/main.css",
    "~/assets/css/font.css",
    "~/assets/css/element.css",
  ],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
});
