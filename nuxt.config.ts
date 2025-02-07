import { resolve } from "path";
// https://nuxt.com/docs/api/configuration/nuxt-config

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
      domain: process.env.DOMAIN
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
        code: "th",
        file: "locales/th.json",
        name: "ภาษาไทย",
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
  hooks: {
    "pages:extend"(pages) {
      pages.push({
        name: "404",
        path: "/:catchall(.*)",
        file: resolve(__dirname, "pages/404.vue"),
      });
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
