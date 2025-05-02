import type { CreateSendWithFileDTO } from "~/types/dto/send.with.file.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const createSendWithFileService = async(
  request: PayloadOnlyRequest<CreateSendWithFileDTO>
): Promise<ResponseService<any>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/send/campaigns/upload/confirm'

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