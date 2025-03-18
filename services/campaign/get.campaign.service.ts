import type { CampaignDTO } from "~/types/dto/campaign/campaign.dto";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getCampaignService = async(
  request: RequestService
): Promise<ResponseService<PaginatedResult<CampaignDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/report/campaign'

  try {
    const { data } = await $axios.get<PaginatedResult<CampaignDTO>>(endpoint, { params: request?.query });
    return {
      status: "success",
      data: data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}