export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  app: {
    head: {
      title: "SMS2FLY",
      charset: "utf-8",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
    },
  },
  devtools: { enabled: true },
  ssr: false,

  modules: ["@nuxtjs/i18n", "@element-plus/nuxt", "@pinia/nuxt", "nuxt-swiper"],
  runtimeConfig: {
    public: {
      api: process.env.NUXT_PUBLIC_API_URL,
      domain: process.env.NUXT_PUBLIC_DOMAIN,
      url: process.env.CLOUDFLARE_URL,
      logoUrl: process.env.LOGO_URL,
      userUid: process.env.USER_UID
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
        code: "km",
        file: "locales/km.json",
        name: "Khmer",
      },
      {
        code: "th",
        file: "locales/th.json",
        name: "Thai",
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
    "~/assets/css/apex.css",
  ],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
});
