import type { SenderDTO } from "~/types/dto/sending/sender.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const deleteSenderByIdService = async(
  request: RequestService
): Promise<ResponseService<SenderDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/sender/${request.path?.uid}`

  try {
    const { data } = await $axios.delete<ResponseService<SenderDTO>>(endpoint);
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