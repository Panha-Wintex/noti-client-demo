import type { ILogoutResponseDTO } from "~/types/dto/auth/logout.dto";

export const logoutService = async() => {
  const { $axios } = useNuxtApp()
  const endpoint = '/auth/logout'

  try {
    const { data } = await $axios.get<ILogoutResponseDTO>(endpoint);
    return {
      status: "success",
      data: data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}