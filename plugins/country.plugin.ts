import { getCountryService } from "~/services/country/get.country.service"

export default defineNuxtPlugin(async (nuxtApp) => {
  const { data } = await getCountryService({query: {
    brand_key: 'SMS2FLY',
    order: 'name',
    sort: 'asc',
    limit: 400,
    page: 1
  }})

  return {
    provide: { countries: data?.items }
  }
})