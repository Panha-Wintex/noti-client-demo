import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { CreateSenderDTO, SenderDTO } from "~/types/dto/sending/sender.dto";
import type { PathAndPayloadOnlyRequest, RequestService, ResponseService } from "~/types/http/service.http";

export const updateSenderService = async(
  request: PathAndPayloadOnlyRequest<DefaultRequestPath, CreateSenderDTO>
): Promise<ResponseService<SenderDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/sender/${request.path?.uid}`

  try {
    const { data } = await $axios.patch<SenderDTO>(endpoint, { ...request.payload });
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