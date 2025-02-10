import type { IConfigDTO } from "~/types/dto/default/ConfigDto";

export const getConfigService = async() => {
  const { $axios } = useNuxtApp()

  try {
    const response = await $axios.get<IConfigDTO>('/config')  
    console.log(response)
    return { data: response.data.data };
  } catch (e: any) {
    console.error(e.message)
    return {message: e.response.data.message}
  }
}