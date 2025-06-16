import type { ICreateSubaccount } from "~/types/dto/subaccount";
import type {
  PayloadOnlyRequest,
  ResponseService,
} from "~/types/http/service.http";

export const createSubAccountService = async (
  request: PayloadOnlyRequest<ICreateSubaccount>
): Promise<ResponseService<ICreateSubaccount>> => {
  const { $axios } = useNuxtApp();
  const endpoint = `/sub-account`;

  try {
    const { data } = await $axios.post<ResponseService<ICreateSubaccount>>(
      endpoint,
      {
        ...request.payload,
      }
    );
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
