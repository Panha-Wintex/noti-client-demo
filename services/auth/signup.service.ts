
import type { ISignUpRequestDTO, ISignUpResponseDTO } from "~/types/dto/auth/SignUpDto";
import type { IRequestService, IResponseService } from "~/types/http/HttpService"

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