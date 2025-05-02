import { getCountryService } from "~/services/country/get.country.service"

export default defineNuxtPlugin(async (nuxtApp) => {
  const { data } = await getCountryService({query: {
    order: 'name',
    sort: 'asc',
    limit: 0,
  }})

  return {
    provide: { countries: data?.items }
  }
})