import { errorNotification } from "~/helpers/notification";
import type { ConfigDTO } from "~/types/dto/default/config.dto";
import type { Result } from "~/types/dto/result.dto";

export const getConfigService = async() => {
  const { $axios } = useNuxtApp()

  try {
    const response = await $axios.get<Result<ConfigDTO>>('/config')  
    return { data: response.data.data };
  } catch (e: any) {
    errorNotification(e.response.data.message)
    console.error(e.response.data.message)
    return {message: e.response.data.message}
  }
}