import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { OTPReportDTO, OTPQuery } from "~/types/dto/report";
import type {
  RequestService,
  ResponseService,
} from "~/types/http/service.http";

export const getOTPReportService = async (
  request: RequestService<undefined, OTPQuery>
): Promise<ResponseService<PaginatedResult<OTPReportDTO>>> => {
  const { $axios } = useNuxtApp();
  const endpoint = "/report/otp";

  try {
    const { data } = await $axios.get<PaginatedResult<OTPReportDTO>>(endpoint, {
      params: request?.query,
    });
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
};
