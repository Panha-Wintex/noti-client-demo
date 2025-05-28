import type { ProfileMeDTO } from "~/types/dto/profile.me.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getProfileMeService = async(
  request?: RequestService
): Promise<ResponseService<ProfileMeDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/profile/me'

  try {
    const { data } = await $axios.get<ResponseService<ProfileMeDTO>>(endpoint, { params: request?.query })
    
    return {
      status: "success",
      data: data.data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}