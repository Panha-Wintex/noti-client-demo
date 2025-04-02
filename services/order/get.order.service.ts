import type { OrderDTO } from "~/types/dto/order/order.dto";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getOrderService = async(
  request: RequestService
): Promise<ResponseService<PaginatedResult<OrderDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/invoice'

  try {
    const { data } = await $axios.get<PaginatedResult<OrderDTO>>(endpoint, { params: request?.query });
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