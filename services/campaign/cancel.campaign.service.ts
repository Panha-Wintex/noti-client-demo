import type {
  RequestService,
  ResponseService,
} from "~/types/http/service.http";

export const cancelCampaignService = async (
  request: RequestService
): Promise<ResponseService<any>> => {
  const { $axios } = useNuxtApp();
  const endpoint = `/send/campaigns/${request.path?.uid}/cancel`;

  try {
    const { data } = await $axios.patch(endpoint, null, {
      params: request.query,
    });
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
};
