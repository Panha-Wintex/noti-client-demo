import { defineStore } from "pinia";
import type { UserDTO } from "~/types/dto/user/user.dto";

export const useProfileStore = defineStore('profile', () => {
  const profile = ref<UserDTO>()

  return { profile }
});