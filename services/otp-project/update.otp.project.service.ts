import type { CreateOTPProjectDTO, OTPProjectDetailDTO } from "~/types/dto/otp.project.dto";
import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { PathAndPayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const updateOTPService = async(
  request: PathAndPayloadOnlyRequest<DefaultRequestPath, CreateOTPProjectDTO>
): Promise<ResponseService<OTPProjectDetailDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/otp-project/${request.path?.uid}`

  try {
    const { data } = await $axios.patch<ResponseService<OTPProjectDetailDTO>>(endpoint, { ...request.payload });
    return {
      status: "success",
      data: data.data
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message
    };
  }
}