import { defineStore } from "pinia";
import type { UserDTO } from "~/types/dto/user/user.dto";

export const useProfileStore = defineStore('profile', () => {
  const profile = ref<UserDTO>()
  const isPlanActive = ref<boolean>(false)

  return { profile, isPlanActive }
});