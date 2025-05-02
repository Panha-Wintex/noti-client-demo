import type { CreateSignUpDTO, SignUpDTO } from "~/types/dto/auth/signup.dto";
import type { PayloadOnlyRequest, RequestService, ResponseService } from "~/types/http/service.http";

export const signUpService = async(
  request: PayloadOnlyRequest<CreateSignUpDTO>
): Promise<ResponseService<SignUpDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/register'

  try {
    const { data } = await $axios.post<SignUpDTO>(endpoint, { ...request.payload });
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