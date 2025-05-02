import type { UpdateSlipDTO } from "~/types/dto/order/order.dto";
import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { PathAndPayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const updateOrderSlipService = async(
  request: PathAndPayloadOnlyRequest<DefaultRequestPath, UpdateSlipDTO>
): Promise<ResponseService<unknown>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/invoice/${request.path?.uid}/upslip`

  try {
    const { data } = await $axios.patch(endpoint, { ...request.payload });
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