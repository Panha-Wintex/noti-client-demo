import type { DashboardCardDTO, DashboardCardQuery } from "~/types/dto/dashboard.card.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getDashboardCardService = async(
  request?: RequestService<unknown, DashboardCardQuery>
): Promise<ResponseService<DashboardCardDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/dashboard/card'

  try {
    const { data } = await $axios.get<ResponseService<DashboardCardDTO>>(endpoint, { params: request?.query })
    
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