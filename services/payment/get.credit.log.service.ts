import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { CreditLogDTO } from "~/types/dto/payment/payment.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getCreditLogService = async(
  request?: RequestService
): Promise<ResponseService<PaginatedResult<CreditLogDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/credit-log'

  try {
    const { data } = await $axios.get<PaginatedResult<CreditLogDTO>>(endpoint, { params: request?.query })
    
    return {
      status: "success",
      data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}