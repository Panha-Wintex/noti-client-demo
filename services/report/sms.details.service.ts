import type {
  RequestService,
  ResponseService,
} from "~/types/http/service.http";
import type { IGetContactInfo } from "~/types/dto/report";
import type { PaginatedResult } from "~/types/dto/pagination.dto";

export const getSmsDetails = async (
  request: RequestService
): Promise<ResponseService<PaginatedResult<IGetContactInfo>>> => {
  const { $axios } = useNuxtApp();
  const endpoint = `/report/campaign/${request.path?.uid}`;

  try {
    const { data } = await $axios.get<PaginatedResult<IGetContactInfo>>(
      endpoint,
      {
        params: request?.query,
      }
    );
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
