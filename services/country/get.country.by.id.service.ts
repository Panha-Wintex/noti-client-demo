import type { CountryDetailDTO, CountryDetailPath } from "~/types/dto/country/country.dto";
import type { Result } from "~/types/dto/result.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getCountryByIdService = async(
  request: RequestService<CountryDetailPath>
) : Promise<ResponseService<CountryDetailDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/country-code/${request.path?.uid}`
  try {
    const { data } = await $axios.get<Result<CountryDetailDTO>>(endpoint)
    return {
      status: "success",
      data: data.data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}