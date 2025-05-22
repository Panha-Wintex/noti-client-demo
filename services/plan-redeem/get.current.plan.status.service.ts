import type { ResponseService } from "~/types/http/service.http";

export const getCurrentPlanStatusService = async(): Promise<ResponseService<boolean>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/plan-redeem/user/current/is-active'

  try {
    const { data } = await $axios.get<ResponseService<boolean>>(endpoint)
    
    return {
      status: "success",
      data: data.data
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message
    };
  }
}