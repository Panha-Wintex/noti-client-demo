import type {
  RequestService,
  ResponseService,
} from "~/types/http/service.http";
import type { IGetOverview } from "~/types/dto/report";

export const getOverview = async (
  request: RequestService
): Promise<ResponseService<IGetOverview>> => {
  const { $axios } = useNuxtApp();
  const endpoint = `/report/campaign/${request.path?.uid}/overview`;

  try {
    const { data } = await $axios.get(endpoint);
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
};
