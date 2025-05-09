import type { OTPProjectDetailDTO } from "~/types/dto/otp.project.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const deleteOTPService = async(
  request: RequestService
): Promise<ResponseService<OTPProjectDetailDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/otp-project/${request.path?.uid}`

  try {
    const { data } = await $axios.delete<ResponseService<OTPProjectDetailDTO>>(endpoint);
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