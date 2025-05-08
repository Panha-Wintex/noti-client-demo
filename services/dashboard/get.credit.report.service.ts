import type { CreditReportDTO, CreditReportQuery } from "~/types/dto/credit.report.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getCreditReportService = async(
  request?: RequestService<unknown, CreditReportQuery>
): Promise<ResponseService<CreditReportDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/dashboard/credit-log/card'

  try {
    const { data } = await $axios.get<ResponseService<CreditReportDTO>>(endpoint, { params: request?.query })
    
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