import { getCountryService } from "~/services/country/get.country.service"

export default defineNuxtPlugin(async (nuxtApp) => {
  const { $webConfig } = useNuxtApp()

  const { data } = await getCountryService({
    query: {
      brand_key: $webConfig?.brand_key as string,
      order: 'name',
      sort: 'asc',
      limit: 400,
      page: 1
    }
  })

  return {
    provide: { countries: data?.items }
  }
})