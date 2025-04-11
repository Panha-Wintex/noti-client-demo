import type { BlackListDTO } from "~/types/dto/blacklist/blacklist.dto";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getBlacklistService = async(
  request?: RequestService
): Promise<ResponseService<PaginatedResult<BlackListDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/blacklist'

  try {
    const { data } = await $axios.get<PaginatedResult<BlackListDTO>>(endpoint, { params: request?.query })
    
    return {
      status: "success",
      data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}