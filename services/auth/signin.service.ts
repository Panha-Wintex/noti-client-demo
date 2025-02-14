import type { ISignInRequestDTO, ISignInResponseDTO } from "~/types/dto/auth/signin.dto";
import type { IRequestService, IResponseService } from "~/types/http/http-service";

export const signInService = async(
  request: IRequestService<ISignInRequestDTO>
): Promise<IResponseService<ISignInResponseDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/auth/login'

  try {
    const { data } = await $axios.post<ISignInResponseDTO>(endpoint, { ...request.payload });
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