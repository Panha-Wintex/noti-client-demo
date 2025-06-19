import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { IGetSubAccount, SubAccountQuery } from "~/types/dto/subaccount";
import type {
  RequestService,
  ResponseService,
} from "~/types/http/service.http";

export const getSubAccountService = async (
  request: RequestService<undefined, SubAccountQuery>
): Promise<ResponseService<PaginatedResult<IGetSubAccount>>> => {
  const { $axios } = useNuxtApp();
  const endpoint = "/sub-account";

  try {
    const { data } = await $axios.get<PaginatedResult<IGetSubAccount>>(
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
