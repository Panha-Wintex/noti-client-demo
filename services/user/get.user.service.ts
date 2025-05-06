import type { UserDTO } from "~/types/dto/user/user.dto";
import type { ResponseService } from "~/types/http/service.http";

export const getUserService = async(): Promise<ResponseService<UserDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/user`

  try {
    const { data } = await $axios.get<ResponseService<UserDTO>>(endpoint);
    return {
      status: "success",
      data: data.data,  
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message
    };
  }
}