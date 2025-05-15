import { defineStore } from "pinia";
import type { ConfigDTO } from "~/types/dto/default/config.dto";

export const useConfigStore = defineStore("config", () => {
  const config = ref<ConfigDTO>({
    brand_key: "",
    site_country: "",
    logo: {
      light: "",
      dark: "",
    },
    name: "",
    favicon: "",
    banner: [],
    vat: {
      tax_number: "",
      display: "",
      value: 0,
    },
  });

  return { config };
});
