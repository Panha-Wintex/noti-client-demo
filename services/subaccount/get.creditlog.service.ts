import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { SubAccountQuery, IGetCreditLog } from "~/types/dto/subaccount";
import type {
  RequestService,
  ResponseService,
} from "~/types/http/service.http";

export const getCreditLogService = async (
  request: RequestService<undefined, SubAccountQuery>
): Promise<ResponseService<PaginatedResult<IGetCreditLog>>> => {
  const { $axios } = useNuxtApp();
  const endpoint = "/sub-account/log";

  try {
    const { data } = await $axios.get<PaginatedResult<IGetCreditLog>>(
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
