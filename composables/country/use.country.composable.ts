import type { CountryDTO } from "~/types/dto/country/country.dto"

export const useCountryComposable = async() => useNuxtApp().$countries
