// import { useWebConfigComposable } from "~/composables/web-config/use.web.config.composable"
// import { getCountryService } from "~/services/country/get.country.service"

// export default defineNuxtPlugin(async (nuxtApp) => {
//   const { get, config } = useWebConfigComposable()

//   await get()

//   if( config.value?.brand_key) {
//     console.error('Brand key is not defined in config. Cannot fetch countries.')
//     return {
//       countries: []
//     }
//   }

//   const { data } = await getCountryService({
//     query: {
//       brand_key: config.value?.brand_key as string,
//       order: 'name',
//       sort: 'asc',
//       limit: 400,
//       page: 1
//     }
//   })

//   return {
//     provide: { countries: data?.items }
//   }
// })