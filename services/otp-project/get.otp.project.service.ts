import type { OTPProjectDTOQuery } from "~/types/dto/otp.project.dto";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getOTPService = async(
  request: RequestService<any, OTPProjectDTOQuery>
): Promise<ResponseService<PaginatedResult<OTPProjectDTOQuery>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/otp-project'

  try {
    const { data } = await $axios.get<PaginatedResult<OTPProjectDTOQuery>>(endpoint, { params: request?.query });
    return {
      status: "success",
      data: data
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message
    };
  }
}