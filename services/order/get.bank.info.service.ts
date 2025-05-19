import type { BankInfoDTO } from "~/types/dto/order/bank.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getBankInfoService = async( request?: RequestService ): Promise<ResponseService<BankInfoDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/invoice/bank-info'

  try {
    const { data } = await $axios.get<ResponseService<BankInfoDTO>>(endpoint);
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