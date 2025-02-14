import type { CountryDTO } from "~/types/dto/country/country.dto";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { IRequestService, IResponseService } from "~/types/http/http-service";

export const getCountryService = async(
  request?: IRequestService
): Promise<IResponseService<PaginatedResult<CountryDTO>>> => {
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