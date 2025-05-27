export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  app: {
    head: {
      title: "SMS2FLY",
      charset: "utf-8",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        // { "http-equiv": "Content-Type", content: "text/html; charset=utf-8" },
        // { "http-equiv": "X-UA-Compatible", content: "IE=edge" },
      ],
    },
  },
  devtools: { enabled: true },
  ssr: false,
  vite: {
    server: {
      allowedHosts: [
        "all",
        "to-camps-pollution-humanities.trycloudflare.com",
        "localhost",
        "127.0.0.1",
      ],
      hmr: {
        port: 443,
      },
    },
  },
  nitro: {
    preset: "cloudflare-pages",
    compressPublicAssets: false,

    // routeRules: {
    //   "/_nuxt/**/*.css": {
    //     headers: {
    //       "Content-Type": "text/css; charset=utf-8",
    //       "Cache-Control": "public, max-age=31536000, immutable",
    //     },
    //   },
    //   "/_nuxt/**/*.js": {
    //     headers: {
    //       "Content-Type": "application/javascript; charset=utf-8",
    //       "Cache-Control": "public, max-age=31536000, immutable",
    //     },
    //   },
    //   "/_nuxt/**/*.mjs": {
    //     headers: {
    //       "Content-Type": "application/javascript; charset=utf-8",
    //       "Cache-Control": "public, max-age=31536000, immutable",
    //     },
    //   },
    //   "/**": {
    //     headers: {
    //       "Content-Type": "text/html; charset=utf-8",
    //       "X-Content-Type-Options": "nosniff",
    //     },
    //   },
    // },
  },

  modules: ["@nuxtjs/i18n", "@element-plus/nuxt", "@pinia/nuxt", "nuxt-swiper"],
  runtimeConfig: {
    public: {
      api: process.env.NUXT_PUBLIC_API_URL,
      domain: process.env.NUXT_PUBLIC_DOMAIN,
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
