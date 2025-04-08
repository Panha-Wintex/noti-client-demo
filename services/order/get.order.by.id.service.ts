import type { OrderDetailDTO, OrderDTO } from "~/types/dto/order/order.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getOrderByIdService = async(
  request: RequestService
): Promise<ResponseService<OrderDetailDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/invoice/${request.path?.uid}/info`

  try {
    const { data } = await $axios.get<ResponseService<OrderDetailDTO>>(endpoint);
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