import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { PlanDTO } from "~/types/dto/plan/plan.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getPlanService = async(
  request?: RequestService
): Promise<ResponseService<PaginatedResult<PlanDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/plan'

  try {
    const { data } = await $axios.get<PaginatedResult<PlanDTO>>(endpoint, { params: request?.query })
    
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