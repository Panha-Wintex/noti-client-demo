import type { ConfigDTO } from "~/types/dto/default/config.dto";
import type { ResponseService } from "~/types/http/service.http";

export const getConfigService = async(): Promise<ResponseService<ConfigDTO>> => {
  const { $axios } = useNuxtApp()

  try {
    const response = await $axios.get<ResponseService<ConfigDTO>>('/config')  
    return { data: response.data.data };
  } catch (e: any) {
    console.error(e.response.data.message)
    return { message: e.response.data.message }
  }
}