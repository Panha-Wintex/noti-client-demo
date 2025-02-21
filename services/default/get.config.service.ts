import type { ConfigDTO } from "~/types/dto/default/config.dto";
import type { Result } from "~/types/dto/result.dto";

export const getConfigService = async() => {
  const { $axios } = useNuxtApp()

  try {
    const response = await $axios.get<Result<ConfigDTO>>('/config')  
    console.log(response)
    return { data: response.data.data };
  } catch (e: any) {
    console.error(e.message)
    return {message: e.response.data.message}
  }
}