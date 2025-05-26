import { defineStore } from "pinia";
import { ref } from "vue";
import type { ConfigDTO } from "~/types/dto/default/config.dto";

export const useWebConfigStore = defineStore('webConfig', () => {
  const config = ref<ConfigDTO>()
  
  return { config }
});