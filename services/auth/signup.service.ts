
import type { ISignUpRequestDTO, ISignUpResponseDTO } from "~/types/dto/auth/signup.dto";
import type { IRequestService, IResponseService } from "~/types/http/http-service"

export const signUpService = async(
  request: IRequestService<ISignUpRequestDTO>
): Promise<IResponseService<ISignUpResponseDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/register'

  try {
    const { data } = await $axios.post<ISignUpResponseDTO>(endpoint, { ...request.payload });
    return {
      status: "success",
      data: { accessToken: data.accessToken },
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}