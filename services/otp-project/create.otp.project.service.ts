import type { CreateOTPProjectDTO, OTPProjectDetailDTO } from "~/types/dto/otp.project.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const createOTPProjectService = async(
  request: PayloadOnlyRequest<CreateOTPProjectDTO>
): Promise<ResponseService<OTPProjectDetailDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/otp-project`

  try {
    const { data } = await $axios.post<ResponseService<OTPProjectDetailDTO>>(endpoint, { ...request.payload });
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