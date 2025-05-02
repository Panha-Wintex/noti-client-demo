import type { CreateResetPasswordDTO } from "~/types/dto/auth/reset.password.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const resetPasswordService = async(
  request: PayloadOnlyRequest<CreateResetPasswordDTO>
): Promise<ResponseService<null>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/auth/reset-password'

  try {
    await $axios.post<CreateResetPasswordDTO>(endpoint, { ...request.payload });
    return {
      status: "success",
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}