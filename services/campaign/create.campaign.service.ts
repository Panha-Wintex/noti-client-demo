import type { CreateCampaignDTO } from "~/types/dto/campaign/campaign.dto";
import type { PayloadOnlyRequest } from "~/types/http/service.http";

export const createCampaignService = async(
  request: PayloadOnlyRequest<CreateCampaignDTO>
): Promise<any> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/send/campaigns'

  try {
    const { data } = await $axios.post(endpoint, { ...request.payload });
    return {
      status: "success",
      data: data.data
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message
    };
  }
}