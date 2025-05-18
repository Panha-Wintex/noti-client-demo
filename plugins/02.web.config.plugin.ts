import { getConfigService } from "~/services/default/get.config.service"

export default defineNuxtPlugin(async (nuxtApp) => {
  const config = await getConfigService()
  
  return {
    provide: { webConfig: config.data }
  }
})