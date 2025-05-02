import type { CreateQuickSendDTO } from "~/types/dto/quick-send/quick.send.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const createQuickSendService = async(
  request: PayloadOnlyRequest<CreateQuickSendDTO>
): Promise<ResponseService<any>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/send/quick-send'

  try {
    const { data } = await $axios.post(endpoint, { ...request.payload });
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