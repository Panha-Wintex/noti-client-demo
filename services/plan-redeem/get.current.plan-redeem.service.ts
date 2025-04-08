import type { CurrentPlanRedeemDTO } from "~/types/dto/plan-redeem/plan-redeem.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getCurrentPlanRedeemService = async(
  request?: RequestService
): Promise<ResponseService<CurrentPlanRedeemDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/plan-redeem/user/current'

  try {
    const { data } = await $axios.get<ResponseService<CurrentPlanRedeemDTO>>(endpoint, { params: request?.query })
    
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