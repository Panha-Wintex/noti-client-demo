import { defineStore } from "pinia";
import type { ProfileMeDTO } from "~/types/dto/profile.me.dto";
import type { UserDTO } from "~/types/dto/user/user.dto";

export const useProfileStore = defineStore('profile', () => {
  const userInfo = ref<UserDTO>()

  const isPlanActive = ref<boolean>(false)

  return { userInfo, isPlanActive }
});