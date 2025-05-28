import { defineStore } from "pinia";
import { ref } from "vue";
import type { ConfigDTO } from "~/types/dto/default/config.dto";
import type { ProfileMeDTO } from "~/types/dto/profile.me.dto";

export const useWebConfigStore = defineStore('webConfig', () => {
  const config = ref<ConfigDTO>()

  const profileMe = ref<ProfileMeDTO>()
  
  return { config, profileMe }
});