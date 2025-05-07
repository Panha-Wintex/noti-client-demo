import type { OTPProjectDetailDTO, UpdateOTPProjectQuery } from "~/types/dto/otp.project.dto";
import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const updateOTPProjectStatusService = async(
  request: RequestService<DefaultRequestPath, UpdateOTPProjectQuery>
): Promise<ResponseService<OTPProjectDetailDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/otp-project/${request.path?.uid}/status`
                                                                                                                                                              
  try {
    const { data } = await $axios.patch<OTPProjectDetailDTO>(
      endpoint, 
      null, 
      { params: request.query }
    );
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