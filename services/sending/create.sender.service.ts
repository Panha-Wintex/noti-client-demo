import type { CreateSenderDTO, SenderDTO } from "~/types/dto/sending/sender.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const createSenderService = async(
  request: PayloadOnlyRequest<CreateSenderDTO>
): Promise<ResponseService<SenderDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/sender'

  try {
    const { data } = await $axios.post<SenderDTO>(endpoint, { ...request.payload });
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