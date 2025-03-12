import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { SenderDTO, SenderQuery } from "~/types/dto/sending/sender.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getSenderService = async(
  request: RequestService<undefined, SenderQuery>
): Promise<ResponseService<PaginatedResult<SenderDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/sender'

  try {
    const { data } = await $axios.get<PaginatedResult<SenderDTO>>(endpoint, { params: request?.query });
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