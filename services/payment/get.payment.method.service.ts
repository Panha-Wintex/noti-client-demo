import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { PaymentMethodDTO, PaymentMethodQuery } from "~/types/dto/payment/payment.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getPaymentMethodService = async(
  request?: RequestService<unknown, PaymentMethodQuery>
): Promise<ResponseService<PaginatedResult<PaymentMethodDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/payment-method'

  try {
    const { data } = await $axios.get<PaginatedResult<PaymentMethodDTO>>(endpoint, { params: request?.query })
    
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