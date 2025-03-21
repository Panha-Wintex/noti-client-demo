import type { UpdateUserDTO } from "~/types/dto/user/user.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const updateUserService = async(
  request: PayloadOnlyRequest<UpdateUserDTO>
): Promise<ResponseService<UpdateUserDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/user/profile`

  try {
    const { data } = await $axios.patch<ResponseService<UpdateUserDTO>>(endpoint, { ...request.payload });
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