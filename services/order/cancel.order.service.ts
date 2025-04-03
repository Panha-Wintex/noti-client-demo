import type { UpdateSlipDTO } from "~/types/dto/order/order.dto";
import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { PathAndPayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const cancelOrderService = async(
  request: PathAndPayloadOnlyRequest<DefaultRequestPath, UpdateSlipDTO>
): Promise<ResponseService<unknown>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/invoice/${request.path?.uid}/cancel`

  try {
    const { data } = await $axios.delete(endpoint);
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