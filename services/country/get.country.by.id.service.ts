import type { CountryDetailDTO } from "~/types/dto/country/country.dto";
import type { Result } from "~/types/dto/result.dto";
import type { IResponseService } from "~/types/http/http-service";

export const getCountryByIdService = async(uid: string) : Promise<IResponseService<CountryDetailDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/country-code/${uid}`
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