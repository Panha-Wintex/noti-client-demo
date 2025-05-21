import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { IGetSubacount, SubacountQeury } from "~/types/dto/subaccount";
import type {
  RequestService,
  ResponseService,
} from "~/types/http/service.http";

export const getSubAccountService = async (
  request: RequestService<undefined, SubacountQeury>
): Promise<ResponseService<PaginatedResult<IGetSubacount>>> => {
  const { $axios } = useNuxtApp();
  const endpoint = "/sub-account";

  try {
    const { data } = await $axios.get<PaginatedResult<IGetSubacount>>(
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
