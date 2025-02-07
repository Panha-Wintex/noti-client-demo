import { defineStore } from "pinia";
import type { IConfig } from "~/types/dto/default/config.dto";

export const useConfigStore = defineStore('config', () => {
  const config = ref<IConfig>({
    brand_key: "",
    site_country: "",
    logo: {
      light: "",
      dark: ""
    },
    name: "",
    favicon: "",
  })

  return { config }
})