import type { CreateSignInDTO, SignInDTO } from "~/types/dto/auth/signin.dto";
import type { PayloadOnlyRequest, RequestService, ResponseService } from "~/types/http/service.http";

export const signInService = async(
  request: PayloadOnlyRequest<CreateSignInDTO>
): Promise<ResponseService<SignInDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/auth/login'

  try {
    const { data } = await $axios.post<SignInDTO>(endpoint, { ...request.payload });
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