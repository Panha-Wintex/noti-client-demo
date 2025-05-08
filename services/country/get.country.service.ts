import type { CountryDTO, CountryQuery } from "~/types/dto/country/country.dto";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getCountryService = async(
  request?: RequestService<DefaultRequestPath, CountryQuery>
): Promise<ResponseService<PaginatedResult<CountryDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/country-code'

  try {
    const { data } = await $axios.get<PaginatedResult<CountryDTO>>(endpoint, { params: request?.query })
    
    return {
      status: "success",
      data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}